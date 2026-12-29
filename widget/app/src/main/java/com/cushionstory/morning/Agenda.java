package com.cushionstory.morning;

import android.Manifest;
import android.content.ContentUris;
import android.content.Context;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.provider.CalendarContract.Calendars;
import android.provider.CalendarContract.Events;
import android.provider.CalendarContract.Instances;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/** 휴대폰에 동기화된 구글 캘린더에서 오늘 일정을 읽는다. 읽기만 한다. */
final class Agenda {
    static final class Event {
        String title;
        long begin;
        long end;
        boolean allDay;

        boolean over(long now) {
            return !allDay && end <= now;
        }

        String when(LocalDate today, ZoneId zone) {
            if (allDay) return "종일";
            DateTimeFormatter f = DateTimeFormatter.ofPattern("a h:mm", Locale.KOREAN);
            boolean fromBefore = begin < today.atStartOfDay(zone).toInstant().toEpochMilli();
            return fromBefore ? "~" + f.format(Instant.ofEpochMilli(end).atZone(zone))
                    : f.format(Instant.ofEpochMilli(begin).atZone(zone));
        }
    }

    enum State { OK, NO_PERMISSION, NO_GOOGLE, ERROR }

    State state = State.OK;
    final List<Event> events = new ArrayList<>();

    static boolean allowed(Context c) {
        return c.checkSelfPermission(Manifest.permission.READ_CALENDAR) == PackageManager.PERMISSION_GRANTED;
    }

    static Agenda load(Context c, LocalDate today, ZoneId zone) {
        Agenda a = new Agenda();
        if (!allowed(c)) {
            a.state = State.NO_PERMISSION;
            return a;
        }
        try {
            a.read(c, today, zone);
        } catch (RuntimeException e) {
            a.events.clear();
            a.state = State.ERROR;
        }
        return a;
    }

    private void read(Context c, LocalDate today, ZoneId zone) {
        Set<Long> google = new HashSet<>();
        try (Cursor q = c.getContentResolver().query(Calendars.CONTENT_URI, new String[] {Calendars._ID},
                Calendars.ACCOUNT_TYPE + "=? AND " + Calendars.VISIBLE + "=1", new String[] {"com.google"}, null)) {
            if (q == null) throw new IllegalStateException("calendar provider missing");
            while (q.moveToNext()) google.add(q.getLong(0));
        }
        if (google.isEmpty()) {
            state = State.NO_GOOGLE;
            return;
        }
        long from = today.atStartOfDay(zone).toInstant().toEpochMilli();
        long to = today.plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli();
        // 종일 일정은 UTC 자정 기준으로 저장되므로 하루씩 넓게 읽고 아래에서 거른다.
        Uri.Builder uri = Instances.CONTENT_URI.buildUpon();
        ContentUris.appendId(uri, from - 86400000L);
        ContentUris.appendId(uri, to + 86400000L);
        long utcFrom = today.atStartOfDay(ZoneOffset.UTC).toInstant().toEpochMilli();
        long utcTo = utcFrom + 86400000L;
        try (Cursor q = c.getContentResolver().query(uri.build(), new String[] {
                Instances.TITLE, Instances.BEGIN, Instances.END, Instances.ALL_DAY, Instances.CALENDAR_ID,
                Instances.STATUS, Instances.SELF_ATTENDEE_STATUS}, null, null, Instances.BEGIN + " ASC")) {
            if (q == null) throw new IllegalStateException("calendar provider missing");
            while (q.moveToNext()) {
                if (!google.contains(q.getLong(4))) continue;
                if (!q.isNull(5) && q.getInt(5) == Events.STATUS_CANCELED) continue;
                if (q.getInt(6) == 2) continue; // 거절한 초대 (Attendees.ATTENDEE_STATUS_DECLINED)
                Event e = new Event();
                e.title = q.getString(0) == null || q.getString(0).trim().isEmpty() ? "(제목 없음)" : q.getString(0).trim();
                e.begin = q.getLong(1);
                e.end = q.getLong(2);
                e.allDay = q.getInt(3) == 1;
                long lo = e.allDay ? utcFrom : from;
                long hi = e.allDay ? utcTo : to;
                boolean startsToday = e.begin >= lo && e.begin < hi;
                boolean spansToday = e.begin < lo && e.end > lo;
                if (startsToday || spansToday) events.add(e);
            }
        }
        events.sort((x, y) -> x.allDay != y.allDay ? (x.allDay ? -1 : 1) : Long.compare(x.begin, y.begin));
    }
}
