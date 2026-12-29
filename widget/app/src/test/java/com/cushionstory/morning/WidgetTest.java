package com.cushionstory.morning;

import static org.junit.Assert.*;

import android.Manifest;
import android.app.Application;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.net.Uri;
import android.view.View;
import android.view.ViewGroup;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.TextView;
import java.io.File;
import java.io.FileOutputStream;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.Shadows;
import org.robolectric.annotation.Config;

@RunWith(RobolectricTestRunner.class)
@Config(qualifiers = "ko-rKR-w411dp-h891dp-xxhdpi")
public class WidgetTest {
    static final ZoneId KST = ZoneId.of("Asia/Seoul");
    static final LocalDate DAY = LocalDate.of(2026, 12, 30);

    /** 휴대폰 캘린더를 흉내 낸다. 1번이 구글, 2번은 다른 계정. */
    public static class FakeCalendar extends ContentProvider {
        static final List<Object[]> rows = new ArrayList<>();
        static boolean google = true;
        @Override public boolean onCreate() { return true; }
        @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
            MatrixCursor c = new MatrixCursor(p);
            if (u.getPath().startsWith("/calendars")) {
                assertEquals("com.google", a[0]);
                if (google) c.addRow(new Object[] {1L});
            } else {
                for (Object[] r : rows) c.addRow(r);
            }
            return c;
        }
        @Override public String getType(Uri u) { return null; }
        @Override public Uri insert(Uri u, ContentValues v) { return null; }
        @Override public int delete(Uri u, String s, String[] a) { return 0; }
        @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
    }

    Application app;

    @Before
    public void setUp() {
        app = RuntimeEnvironment.getApplication();
        FakeCalendar.rows.clear();
        FakeCalendar.google = true;
        Robolectric.setupContentProvider(FakeCalendar.class, "com.android.calendar");
        Shadows.shadowOf(app).grantPermissions(Manifest.permission.READ_CALENDAR);
    }

    static long at(int day, int h, int m) {
        return LocalDateTime.of(2026, 12, day, h, m).atZone(KST).toInstant().toEpochMilli();
    }

    static long utc(int day) {
        return LocalDate.of(2026, 12, day).atStartOfDay(ZoneOffset.UTC).toInstant().toEpochMilli();
    }

    static void event(String title, long b, long e, boolean all, long cal, int status, int me) {
        FakeCalendar.rows.add(new Object[] {title, b, e, all ? 1 : 0, cal, status, me});
    }

    @Test
    public void countdown() {
        assertEquals("153일", Days.count(LocalDate.of(2026, 12, 29)));
        assertEquals("1일", Days.count(LocalDate.of(2027, 5, 30)));
        assertEquals("D-DAY", Days.count(Days.GOAL));
        assertEquals("D+1", Days.count(LocalDate.of(2027, 6, 1)));
    }

    @Test
    public void nagChangesEveryDayAndMainIsFrequent() {
        int main = 0, n = 0;
        java.util.Set<String> seen = new java.util.HashSet<>();
        for (LocalDate d = DAY; !d.isAfter(Days.GOAL); d = d.plusDays(1), n++) {
            assertNotEquals(Days.nag(d), Days.nag(d.plusDays(1)));
            if (Days.nag(d).equals(Days.MAIN)) main++;
            seen.add(Days.nag(d));
        }
        assertTrue(Math.abs(main * 2 - n) <= 1);
        assertEquals(Days.OTHERS.length + 1, seen.size());
    }

    @Test
    public void todosRollOver() {
        Todos.edit(app, DAY, new String[] {"하나", "둘", "셋"});
        Todos.toggle(app, DAY, 0);
        assertTrue(Todos.load(app, DAY).done[0]);
        Todos t = Todos.load(app, DAY.plusDays(1));
        assertArrayEquals(new String[] {"둘", "셋", ""}, t.text);
        assertFalse(t.done[0] || t.done[1] || t.done[2]);
        Todos.toggle(app, DAY.plusDays(1), 2); // 빈 줄은 체크되지 않는다
        assertFalse(Todos.load(app, DAY.plusDays(1)).done[2]);
    }

    @Test
    public void agendaFilters() {
        event("오늘", at(30, 10, 0), at(30, 11, 0), false, 1, 1, 1);
        event("삼성캘린더", at(30, 10, 0), at(30, 11, 0), false, 2, 1, 1);
        event("취소", at(30, 10, 0), at(30, 11, 0), false, 1, 2, 1);
        event("거절", at(30, 10, 0), at(30, 11, 0), false, 1, 1, 2);
        event("어제", at(29, 10, 0), at(30, 0, 0), false, 1, 1, 1);
        event("내일", at(31, 0, 0), at(31, 1, 0), false, 1, 1, 1);
        event("어제종일", utc(29), utc(30), true, 1, 1, 0);
        event("오늘종일", utc(30), utc(31), true, 1, 1, 0);
        event("내일종일", utc(31), utc(31) + 86400000L, true, 1, 1, 0);
        event("밤샘", at(29, 23, 0), at(30, 2, 0), false, 1, 1, 1);
        Agenda a = Agenda.load(app, DAY, KST);
        List<String> got = new ArrayList<>();
        for (Agenda.Event e : a.events) got.add(e.title);
        assertEquals(java.util.Arrays.asList("오늘종일", "밤샘", "오늘"), got);
        assertEquals("오전 10:00", a.events.get(2).when(DAY, KST));
        assertEquals("~오전 2:00", a.events.get(1).when(DAY, KST));
    }

    @Test
    public void agendaMessages() {
        assertEquals("오늘은 일정이 없어요", line(Agenda.load(app, DAY, KST)));
        FakeCalendar.google = false;
        assertEquals("휴대폰에 구글 캘린더가 없어요", line(Agenda.load(app, DAY, KST)));
        Shadows.shadowOf(app).denyPermissions(Manifest.permission.READ_CALENDAR);
        assertEquals("눌러서 구글 캘린더 연결하기", line(Agenda.load(app, DAY, KST)));
    }

    static String line(Agenda a) {
        return MorningWidget.lines(a, DAY, KST, at(30, 7, 0), 3).get(0).toString();
    }

    /** 진짜 위젯 매니저에 올린 뒤 줄을 눌러 본다. */
    @Test
    public void tappingRowChecksIt() throws Exception {
        LocalDate now = LocalDate.now();
        Todos.edit(app, now, new String[] {"샘플 넘기기", "", ""});
        AppWidgetManager m = AppWidgetManager.getInstance(app);
        int id = Shadows.shadowOf(m).createWidget(MorningWidget.class, R.layout.widget);
        MorningWidget.drawAll(app);
        assertTrue(Shadows.shadowOf(m).getViewFor(id).findViewById(R.id.todo0).hasOnClickListeners());
        tap(0);
        assertTrue(Todos.load(app, now).done[0]);
        TextView t = Shadows.shadowOf(m).getViewFor(id).findViewById(R.id.todo_text0);
        assertTrue((t.getPaintFlags() & android.graphics.Paint.STRIKE_THRU_TEXT_FLAG) != 0);
        tap(0);
        assertFalse(Todos.load(app, now).done[0]);
        // 어제 화면에서 누른 것은 무시
        new MorningWidget().onReceive(app, new Intent(app, MorningWidget.class).setAction(MorningWidget.TOGGLE)
                .putExtra("i", 0).putExtra("day", now.toEpochDay() - 1));
        assertFalse(Todos.load(app, now).done[0]);
    }

    /** 위젯이 줄에 걸어 둔 그 PendingIntent를 보낸다. */
    void tap(int i) throws Exception {
        android.app.PendingIntent p = android.app.PendingIntent.getBroadcast(app, 10 + i,
                new Intent(app, MorningWidget.class).setAction(MorningWidget.TOGGLE),
                android.app.PendingIntent.FLAG_NO_CREATE | android.app.PendingIntent.FLAG_IMMUTABLE);
        assertNotNull(p);
        Intent sent = Shadows.shadowOf(p).getSavedIntent();
        new MorningWidget().onReceive(app, sent);
    }

    @Test
    public void appSavesTodos() throws Exception {
        MainActivity a = Robolectric.buildActivity(MainActivity.class).setup().get();
        ((EditText) a.findViewById(R.id.edit0)).setText(" 재단 맡길 사람 찾기 ");
        shot(a.findViewById(android.R.id.content), 411, 891, "app");
        a.findViewById(R.id.save).performClick();
        assertEquals("재단 맡길 사람 찾기", Todos.load(app, LocalDate.now()).text[0]);
        assertTrue(a.isFinishing());
    }

    @Test
    public void pictures() throws Exception {
        Todos.edit(app, DAY, new String[] {"재단 맡길 분께 전화하기", "신상품 사진 고르기", "원단 발주 확인하고 거래처에 답장 보내기"});
        Todos.toggle(app, DAY, 1);
        event("엄마 생신", utc(30), utc(31), true, 1, 1, 0);
        event("아침 회의", at(30, 6, 0), at(30, 6, 30), false, 1, 1, 1);
        event("원단 거래처 미팅", at(30, 10, 30), at(30, 11, 0), false, 1, 1, 1);
        event("촬영 스튜디오 방문 및 신상품 촬영", at(30, 14, 0), at(30, 16, 0), false, 1, 1, 1);
        event("치과", at(30, 18, 0), at(30, 19, 0), false, 1, 1, 1);
        widget(340, 490, DAY, "w340x490");
        widget(372, 560, DAY.plusDays(0), "w372x560");
        widget(330, 400, DAY, "w330x400");
        widget(372, 700, DAY, "w372x700");
        FakeCalendar.rows.clear();
        Todos.edit(app, DAY.plusDays(1), new String[] {"", "", ""});
        widget(340, 490, DAY.plusDays(1), "w-empty");
        widget(253, 526, DAY.plusDays(1), "w-tall");
    }

    /** 모든 한마디가 어떤 크기에서도 아래 내용을 밀어내지 않는지 본다. */
    @Test
    public void everyNagFits() throws Exception {
        for (int n = 1; n <= 8; n++) {
            event("일정 " + n, at(30, 8 + n, 0), at(30, 9 + n, 0), false, 1, 1, 1);
            if (n > 3 && n < 8) continue;
            for (int[] s : new int[][] {{340, 490}, {372, 560}, {330, 400}, {372, 700}, {260, 480}, {372, 330}})
                checkFits(s[0], s[1]);
        }
    }

    View render(int w, int h, LocalDate day) {
        long now = day.atTime(7, 0).atZone(KST).toInstant().toEpochMilli();
        View v = MorningWidget.build(app, w, h, day, KST, now, Agenda.load(app, day, KST)).apply(app, new FrameLayout(app));
        float d = app.getResources().getDisplayMetrics().density;
        v.measure(View.MeasureSpec.makeMeasureSpec((int) (w * d), View.MeasureSpec.EXACTLY),
                View.MeasureSpec.makeMeasureSpec((int) (h * d), View.MeasureSpec.EXACTLY));
        v.layout(0, 0, v.getMeasuredWidth(), v.getMeasuredHeight());
        return v;
    }

    void checkFits(int w, int h) {
        // 일정이 8개 있는 날의 목록을 그대로 두고, 한마디만 34일치 바꿔 가며 그린다.
        Agenda a = Agenda.load(app, DAY, KST);
        for (int k = 0; k < Days.OTHERS.length * 2; k++) {
            LocalDate day = DAY.plusDays(k);
            View v = MorningWidget.build(app, w, h, day, KST, at(30, 7, 0), a).apply(app, new FrameLayout(app));
            float d = app.getResources().getDisplayMetrics().density;
            v.measure(View.MeasureSpec.makeMeasureSpec((int) (w * d), View.MeasureSpec.EXACTLY),
                    View.MeasureSpec.makeMeasureSpec((int) (h * d), View.MeasureSpec.EXACTLY));
            v.layout(0, 0, v.getMeasuredWidth(), v.getMeasuredHeight());
            String at = w + "x" + h + " " + Days.nag(day);
            assertEquals("한마디 줄 수 " + at, 1, ((TextView) v.findViewById(R.id.nag)).getLineCount());
            ViewGroup cal = v.findViewById(R.id.cal);
            int shown = 0;
            for (int i = 1; i < cal.getChildCount(); i++) {
                TextView c = (TextView) cal.getChildAt(i);
                if (c.getVisibility() != View.VISIBLE) continue;
                shown++;
                int room = c.getHeight() - c.getPaddingTop() - c.getPaddingBottom();
                assertTrue("일정 줄 잘림 " + at, c.getLayout().getHeight() <= room);
                assertTrue("넘침 " + at, cal.getTop() + c.getBottom() <= v.getHeight());
            }
            assertTrue("일정이 안 보임 " + at, shown >= Math.min(2, a.events.size()));
        }
    }

    void widget(int w, int h, LocalDate day, String name) throws Exception {
        View v = render(w, h, day);
        shot(v, w, h, name);
    }

    static void shot(View v, int w, int h, String name) throws Exception {
        Bitmap b = Bitmap.createBitmap(v.getWidth(), v.getHeight(), Bitmap.Config.ARGB_8888);
        v.draw(new Canvas(b));
        File dir = new File("build/shots");
        dir.mkdirs();
        try (FileOutputStream o = new FileOutputStream(new File(dir, name + ".png"))) {
            b.compress(Bitmap.CompressFormat.PNG, 100, o);
        }
    }
}
