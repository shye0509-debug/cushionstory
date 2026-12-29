package com.cushionstory.morning;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.provider.CalendarContract;

/** 캘린더가 바뀌면 위젯을 다시 그린다. */
public class CalendarWatch extends JobService {
    private static final int ID = 1;

    static void start(Context c) {
        if (!Agenda.allowed(c)) return;
        c.getSystemService(JobScheduler.class).schedule(
                new JobInfo.Builder(ID, new ComponentName(c, CalendarWatch.class))
                        .addTriggerContentUri(new JobInfo.TriggerContentUri(CalendarContract.CONTENT_URI,
                                JobInfo.TriggerContentUri.FLAG_NOTIFY_FOR_DESCENDANTS))
                        .setTriggerContentUpdateDelay(2000)
                        .setTriggerContentMaxDelay(15000)
                        .build());
    }

    static void ensure(Context c) {
        if (c.getSystemService(JobScheduler.class).getPendingJob(ID) == null) start(c);
    }

    @Override
    public boolean onStartJob(JobParameters params) {
        start(this); // 한 번 울리면 끝나는 감시라 다시 건다
        MorningWidget.drawAll(this);
        return false;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        return true;
    }
}
