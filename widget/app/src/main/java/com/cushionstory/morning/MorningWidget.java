package com.cushionstory.morning;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.app.job.JobScheduler;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.SpannableString;
import android.text.StaticLayout;
import android.text.TextPaint;
import android.text.style.ForegroundColorSpan;
import android.text.style.StyleSpan;
import android.util.TypedValue;
import android.view.View;
import android.widget.RemoteViews;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;

public class MorningWidget extends AppWidgetProvider {
    static final String TOGGLE = "com.cushionstory.morning.TOGGLE";
    static final String REDRAW = "com.cushionstory.morning.REDRAW";

    private static final int[] ROW = {R.id.todo0, R.id.todo1, R.id.todo2};
    private static final int[] CHECK = {R.id.check0, R.id.check1, R.id.check2};
    private static final int[] TEXT = {R.id.todo_text0, R.id.todo_text1, R.id.todo_text2};
    private static final int[] EVENT = {R.id.event0, R.id.event1, R.id.event2, R.id.event3,
            R.id.event4, R.id.event5, R.id.event6, R.id.event7};

    private static final int INK = 0xFF10233F;
    private static final int FADED = 0xFF5A6C87;
    private static final int BLUE = 0xFF1D4C82;

    @Override
    public void onReceive(Context c, Intent in) {
        String action = in.getAction();
        if (TOGGLE.equals(action)) {
            LocalDate today = LocalDate.now();
            // 어제 그려진 화면을 누른 것이면 줄 순서가 달라졌을 수 있어 새로 그리기만 한다.
            if (in.getLongExtra("day", -1) == today.toEpochDay()) Todos.toggle(c, today, in.getIntExtra("i", -1));
            drawAll(c);
        } else if (REDRAW.equals(action) || Intent.ACTION_TIME_CHANGED.equals(action)
                || Intent.ACTION_TIMEZONE_CHANGED.equals(action) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(action)) {
            drawAll(c);
        } else {
            super.onReceive(c, in);
        }
    }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        drawAll(c);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) {
        drawAll(c);
    }

    @Override
    public void onDisabled(Context c) {
        c.getSystemService(AlarmManager.class).cancel(redraw(c));
        c.getSystemService(JobScheduler.class).cancelAll();
    }

    static void drawAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, MorningWidget.class));
        if (ids.length == 0) return;
        ZoneId zone = ZoneId.systemDefault();
        LocalDate today = LocalDate.now(zone);
        long now = System.currentTimeMillis();
        Agenda agenda = Agenda.load(c, today, zone);
        for (int id : ids) {
            Bundle o = m.getAppWidgetOptions(id);
            // 세로 화면에서의 크기 = 가장 좁은 폭 x 가장 큰 높이
            int w = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH);
            int h = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
            m.updateAppWidget(id, build(c, w > 0 ? w : 340, h > 0 ? h : 480, today, zone, now, agenda));
        }
        long midnight = today.plusDays(1).atStartOfDay(zone).toInstant().toEpochMilli();
        c.getSystemService(AlarmManager.class)
                .setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, midnight + 1000, redraw(c));
        CalendarWatch.ensure(c);
    }

    private static PendingIntent redraw(Context c) {
        return PendingIntent.getBroadcast(c, 100, new Intent(c, MorningWidget.class).setAction(REDRAW),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static RemoteViews build(Context c, int w, int h, LocalDate today, ZoneId zone, long now, Agenda agenda) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
        // 위젯 크기에 맞춰 글씨를 키우고 줄인다. 기준은 340 x 490dp.
        float u = Math.max(0.6f, Math.min(1.5f, Math.min(w / 340f, h / 490f)));
        float d = c.getResources().getDisplayMetrics().density * u;

        pad(v, R.id.body, d, 16, 14, 16, 12);
        size(v, R.id.until, 17 * u);
        size(v, R.id.days, 70 * u);
        String nag = Days.nag(today);
        float nagSize = oneLine(nag, 22 * u, (w - 32 * u - 2));
        size(v, R.id.nag, nagSize);
        pad(v, R.id.nag, d, 0, 6, 0, 10);
        v.setTextViewText(R.id.until, Days.until(today));
        v.setTextViewText(R.id.days, Days.count(today));
        v.setTextViewText(R.id.nag, nag);

        // 일정이 적어 자리가 남으면 아래쪽 글씨를 최대 1.4배까지 키우고, 그래도 남으면 줄 사이를 벌린다.
        // 높이는 휴대폰 글꼴로 직접 잰다. 자리가 모자라면 들어가는 만큼만 보여 준다.
        float top = 14 * u + line(17 * u) + line(70 * u) + 16 * u + line(nagSize) + 14 * u + 12 * u + 12 * u;
        int want = Math.max(1, Math.min(EVENT.length, agenda.events.size()));
        float textUnit = u;
        float spare = 0;
        int rows = 1;
        for (float k = 1.4f; k > 0.99f; k -= 0.05f) {
            textUnit = u * k;
            float used = top + 2 * line(16 * textUnit) + 3 * Math.max(28, 12 * u + line(21 * textUnit));
            float row = 5 * u + line(20 * textUnit);
            int fits = (int) ((h - used) / row);
            rows = Math.max(1, Math.min(want, fits));
            spare = Math.max(0, h - used - rows * row);
            if (fits >= want) break;
        }
        float gap = Math.min(14 * u, spare / (6 + rows)) / u;

        PendingIntent app = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        v.setOnClickPendingIntent(R.id.top, app);
        v.setOnClickPendingIntent(R.id.nag, app);
        v.setOnClickPendingIntent(R.id.todo_head, app);

        pad(v, R.id.todos, d, 12, 10, 12, 4);
        size(v, R.id.todo_title, 16 * textUnit);
        size(v, R.id.todo_edit, 16 * textUnit);
        pad(v, R.id.todo_edit, d, 12, 0, 2, 0);
        Todos t = Todos.load(c, today);
        for (int i = 0; i < Todos.N; i++) {
            boolean empty = t.text[i].isEmpty();
            size(v, TEXT[i], 21 * textUnit);
            pad(v, TEXT[i], d, 10, 6 + gap, 0, 6 + gap);
            v.setTextViewText(TEXT[i], empty ? "눌러서 할 일 적기" : t.text[i]);
            v.setTextColor(TEXT[i], empty || t.done[i] ? FADED : INK);
            v.setInt(TEXT[i], "setPaintFlags", Paint.ANTI_ALIAS_FLAG | (t.done[i] ? Paint.STRIKE_THRU_TEXT_FLAG : 0));
            v.setImageViewResource(CHECK[i], t.done[i] ? R.drawable.check_on : R.drawable.check_off);
            v.setContentDescription(CHECK[i], t.done[i] ? "끝냄" : "아직");
            Intent tap = new Intent(c, MorningWidget.class).setAction(TOGGLE)
                    .putExtra("i", i).putExtra("day", today.toEpochDay());
            v.setOnClickPendingIntent(ROW[i], empty ? app : PendingIntent.getBroadcast(c, 10 + i, tap,
                    PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        }

        pad(v, R.id.cal, d, 12, 12, 12, 0);
        size(v, R.id.cal_title, 16 * textUnit);
        List<CharSequence> lines = lines(agenda, today, zone, now, rows);
        int hidden = hidden(agenda, now, rows);
        v.setTextViewText(R.id.cal_title, hidden > 0 ? "오늘 일정 · " + hidden + "개 더 있어요" : "오늘 일정");
        for (int i = 0; i < EVENT.length; i++) {
            boolean show = i < lines.size();
            v.setViewVisibility(EVENT[i], show ? View.VISIBLE : View.GONE);
            if (!show) continue;
            size(v, EVENT[i], 20 * textUnit);
            pad(v, EVENT[i], d, 0, 5 + gap, 0, 0);
            v.setTextViewText(EVENT[i], lines.get(i));
        }
        v.setOnClickPendingIntent(R.id.cal, agenda.state == Agenda.State.OK ? calendar(c, now) : app);
        return v;
    }

    /** 자리가 모자라면 이미 끝난 일정부터 뺀다. */
    private static List<Agenda.Event> fit(Agenda a, long now, int rows) {
        List<Agenda.Event> left = new ArrayList<>(a.events);
        for (int i = 0; i < left.size() && left.size() > rows; ) {
            if (left.get(i).over(now)) left.remove(i); else i++;
        }
        return left;
    }

    /** 아직 안 끝났는데 자리가 없어 못 보여 주는 일정 수. */
    static int hidden(Agenda a, long now, int rows) {
        return Math.max(0, fit(a, now, rows).size() - rows);
    }

    /** 굵은 글씨 한 줄이 width(dp)에 들어가는 크기. 너무 작아질 바엔 두 줄로 둔다. */
    private static float oneLine(String text, float size, float width) {
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setTypeface(Typeface.DEFAULT_BOLD);
        p.setTextSize(size * 10);
        float need = p.measureText(text) / 10;
        return need <= width ? size : Math.max(size * 0.75f, size * width / need * 0.98f);
    }

    /** 이 크기 글씨 한 줄의 높이(dp). 한글 글꼴의 높이까지 포함한다. */
    private static float line(float size) {
        TextPaint p = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        p.setTextSize(size * 10);
        p.setTypeface(Typeface.DEFAULT_BOLD);
        String s = "가1";
        StaticLayout.Builder b = StaticLayout.Builder.obtain(s, 0, s.length(), p, 100000).setIncludePad(false);
        if (Build.VERSION.SDK_INT >= 28) b.setUseLineSpacingFromFallbacks(true);
        return b.build().getHeight() / 10f + 0.5f;
    }

    static List<CharSequence> lines(Agenda a, LocalDate today, ZoneId zone, long now, int rows) {
        List<CharSequence> out = new ArrayList<>();
        switch (a.state) {
            case NO_PERMISSION: out.add("눌러서 구글 캘린더 연결하기"); return out;
            case NO_GOOGLE: out.add("휴대폰에 구글 캘린더가 없어요"); return out;
            case ERROR: out.add("일정을 읽지 못했어요"); return out;
            default:
        }
        if (a.events.isEmpty()) {
            out.add("오늘은 일정이 없어요");
            return out;
        }
        List<Agenda.Event> left = fit(a, now, rows);
        for (int i = 0; i < Math.min(rows, left.size()); i++) {
            Agenda.Event e = left.get(i);
            String when = e.when(today, zone);
            SpannableString s = new SpannableString(when + "  " + e.title);
            boolean over = e.over(now);
            s.setSpan(new ForegroundColorSpan(over ? FADED : INK), 0, s.length(), 0);
            if (!over) s.setSpan(new ForegroundColorSpan(BLUE), 0, when.length(), 0);
            s.setSpan(new StyleSpan(Typeface.BOLD), 0, when.length(), 0);
            out.add(s);
        }
        return out;
    }

    private static PendingIntent calendar(Context c, long now) {
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("content://com.android.calendar/time/" + now))
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (c.getPackageManager().getLaunchIntentForPackage("com.google.android.calendar") != null) {
            i.setPackage("com.google.android.calendar");
        }
        return PendingIntent.getActivity(c, 1, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static void size(RemoteViews v, int id, float dp) {
        v.setTextViewTextSize(id, TypedValue.COMPLEX_UNIT_DIP, dp);
    }

    private static void pad(RemoteViews v, int id, float d, float l, float t, float r, float b) {
        v.setViewPadding(id, Math.round(l * d), Math.round(t * d), Math.round(r * d), Math.round(b * d));
    }
}
