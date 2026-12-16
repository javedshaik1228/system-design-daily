package io.github.javedshaik1228.systemdesigndaily;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.util.Log;

/** Looks for new blogs twice a day, when the phone is online. */
public class SyncJob extends JobService {
    private static final int ID = 1;

    static void plan(Context context) {
        JobScheduler jobs = context.getSystemService(JobScheduler.class);
        for (JobInfo job : jobs.getAllPendingJobs()) if (job.getId() == ID) return;
        jobs.schedule(new JobInfo.Builder(ID, new ComponentName(context, SyncJob.class)).setPeriodic(12 * 3600000L).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).build());
    }

    @Override
    public boolean onStartJob(final JobParameters params) {
        new Thread("sync") {
            @Override
            public void run() {
                boolean again = false;
                try {
                    if (Blogs.sync(SyncJob.this)) DailyWidget.showAll(SyncJob.this);
                } catch (Exception e) {
                    Log.w("SyncJob", "no new blogs", e);
                    again = true;
                }
                jobFinished(params, again);
            }
        }.start();
        return true;
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        return true;
    }
}
