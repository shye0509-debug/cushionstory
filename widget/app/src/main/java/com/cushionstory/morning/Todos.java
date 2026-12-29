package com.cushionstory.morning;

import android.content.Context;
import android.content.SharedPreferences;
import java.time.LocalDate;

/** 할 일 3개. 날이 바뀌면 끝낸 일은 지우고, 못 끝낸 일은 오늘로 넘긴다. */
final class Todos {
    static final int N = 3;
    final String[] text = new String[N];
    final boolean[] done = new boolean[N];

    private Todos() {}

    private static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("todos", Context.MODE_PRIVATE);
    }

    static synchronized Todos load(Context c, LocalDate today) {
        SharedPreferences p = prefs(c);
        Todos t = new Todos();
        for (int i = 0; i < N; i++) {
            t.text[i] = p.getString("text" + i, "");
            t.done[i] = p.getBoolean("done" + i, false);
        }
        if (p.getLong("day", today.toEpochDay()) != today.toEpochDay()) {
            int k = 0;
            for (int i = 0; i < N; i++) {
                if (!t.done[i] && !t.text[i].isEmpty()) t.text[k++] = t.text[i];
            }
            for (int i = 0; i < N; i++) {
                if (i >= k) t.text[i] = "";
                t.done[i] = false;
            }
            t.save(c, today);
        }
        return t;
    }

    void save(Context c, LocalDate today) {
        SharedPreferences.Editor e = prefs(c).edit().putLong("day", today.toEpochDay());
        for (int i = 0; i < N; i++) {
            e.putString("text" + i, text[i]);
            e.putBoolean("done" + i, done[i]);
        }
        e.commit();
    }

    static synchronized void toggle(Context c, LocalDate today, int i) {
        Todos t = load(c, today);
        if (i < 0 || i >= N || t.text[i].isEmpty()) return;
        t.done[i] = !t.done[i];
        t.save(c, today);
    }

    static synchronized void edit(Context c, LocalDate today, String[] texts) {
        Todos t = load(c, today);
        for (int i = 0; i < N; i++) {
            String s = texts[i].trim();
            if (!s.equals(t.text[i])) t.done[i] = false;
            t.text[i] = s;
        }
        t.save(c, today);
    }
}
