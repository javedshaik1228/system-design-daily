package io.github.javedshaik1228.systemdesigndaily;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.graphics.Point;
import android.os.Build;
import android.util.SizeF;
import android.view.WindowManager;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.widget.RemoteViews;
import java.util.Calendar;
import org.json.JSONArray;
import org.json.JSONObject;

/** The Home Screen widget: the drawing of the day, a button for the next blog and one for the one before. */
public class DailyWidget extends AppWidgetProvider {
    private static final String NEXT = "next", BACK = "back", MIDNIGHT = "midnight";
    private static final int IMMUTABLE = 0x04000000; // PendingIntent.FLAG_IMMUTABLE

    @Override
    public void onReceive(Context context, Intent intent) {
        String action = String.valueOf(intent.getAction());
        int id = intent.getIntExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, 0);
        switch (action) {
            case NEXT:
            case BACK: {
                if (id == 0) return;
                SharedPreferences prefs = Blogs.prefs(context);
                int turn = prefs.getInt("turn" + id, 0) + (action.equals(NEXT) ? 1 : -1);
                if (Blogs.place(turn) < 0) return;
                prefs.edit().putInt("turn" + id, turn).apply();
                show(context, AppWidgetManager.getInstance(context), id);
                break;
            }
            case MIDNIGHT:
            case Intent.ACTION_TIME_CHANGED:
            case Intent.ACTION_TIMEZONE_CHANGED:
            case Intent.ACTION_MY_PACKAGE_REPLACED:
                showAll(context);
                break;
            default:
                super.onReceive(context, intent);
        }
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) show(context, manager, id);
        wakeAtMidnight(context);
        SyncJob.plan(context);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager manager, int id, Bundle options) {
        show(context, manager, id);
    }

    @Override
    public void onDeleted(Context context, int[] ids) {
        SharedPreferences.Editor edit = Blogs.prefs(context).edit();
        for (int id : ids) edit.remove("turn" + id);
        edit.apply();
    }

    @Override
    public void onDisabled(Context context) {
        context.getSystemService(AlarmManager.class).cancel(midnight(context));
    }

    static int[] ids(Context context) {
        return AppWidgetManager.getInstance(context).getAppWidgetIds(new ComponentName(context, DailyWidget.class));
    }

    static void showAll(Context context) {
        int[] ids = ids(context);
        for (int id : ids) show(context, AppWidgetManager.getInstance(context), id);
        if (ids.length > 0) wakeAtMidnight(context);
    }

    private static PendingIntent midnight(Context context) {
        return PendingIntent.getBroadcast(context, 0, new Intent(context, DailyWidget.class).setAction(MIDNIGHT), PendingIntent.FLAG_UPDATE_CURRENT | IMMUTABLE);
    }

    private static void wakeAtMidnight(Context context) {
        Calendar c = Calendar.getInstance();
        c.add(Calendar.DATE, 1);
        c.set(Calendar.HOUR_OF_DAY, 0);
        c.set(Calendar.MINUTE, 0);
        c.set(Calendar.SECOND, 5);
        context.getSystemService(AlarmManager.class).set(AlarmManager.RTC, c.getTimeInMillis(), midnight(context));
    }

    private static PendingIntent press(Context context, String action, int id) {
        Intent intent = new Intent(context, DailyWidget.class).setAction(action).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id);
        return PendingIntent.getBroadcast(context, id, intent, PendingIntent.FLAG_UPDATE_CURRENT | IMMUTABLE);
    }

    static void show(Context context, AppWidgetManager manager, int id) {
        Bundle o = manager.getAppWidgetOptions(id);
        int minW = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH), maxW = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH);
        int minH = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT), maxH = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
        if (minW <= 0 || maxH <= 0) { // the launcher hasn't said yet
            minW = 346;
            maxH = 400;
        }
        int turn = Blogs.prefs(context).getInt("turn" + id, 0), place = Blogs.place(turn);
        if (place < 0) { // the phone's clock was set back
            turn -= place;
            place = 0;
            Blogs.prefs(context).edit().putInt("turn" + id, turn).apply();
        }
        try {
            @SuppressWarnings("unchecked")
            List<SizeF> sizes = (List<SizeF>) (List<?>) o.getParcelableArrayList("appWidgetSizes"); // from Android 12 on
            int n = sizes == null ? 0 : sizes.size();
            Point screen = new Point();
            context.getSystemService(WindowManager.class).getDefaultDisplay().getRealSize(screen);
            // All pictures of a widget together may hold 1.5 screens. This stays well below.
            Painter.Sheet.most = Math.min(1300000f, 1.1f * screen.x * screen.y / Math.max(2, n));
            if (Build.VERSION.SDK_INT >= 31 && n > 0) {
                Map<SizeF, RemoteViews> all = new HashMap<>();
                for (SizeF size : sizes) if (all.size() < 16 && !all.containsKey(size)) all.put(size, views(context, id, place, size.getWidth(), size.getHeight()));
                try {
                    manager.updateAppWidget(id, RemoteViews.class.getConstructor(Map.class).newInstance(all));
                    return;
                } catch (ReflectiveOperationException e) {
                    Log.w("DailyWidget", "one size only", e);
                }
            }
            // Upright, a cell is as narrow and as high as it gets. On its side it is the other way round.
            RemoteViews upright = views(context, id, place, minW, maxH), views = upright;
            if (maxW > 0 && minH > 0 && (maxW != minW || minH != maxH)) views = new RemoteViews(views(context, id, place, maxW, minH), upright);
            manager.updateAppWidget(id, views);
        } catch (RuntimeException e) {
            Log.e("DailyWidget", "can't draw blog " + place, e);
        }
    }

    private static RemoteViews views(Context context, int id, int place, float w, float h) {
        Blogs blogs = Blogs.get(context);
        int index = place % blogs.list.size();
        JSONObject card = blogs.card(index);
        JSONArray lanes = card.optJSONArray("lanes");
        String title = card.optString("t");
        Painter painter = Painter.get(context);
        Configuration config = context.getResources().getConfiguration();
        float density = context.getResources().getDisplayMetrics().density, fs = Math.max(1, Math.min(config.fontScale, 1.3f));
        float edge = 16, room = w - 2 * edge, inner = h - 2 * edge;
        boolean wide = h < 280 && w >= 250, small = h < 280 && !wide, low = wide && h < 130;
        RemoteViews v = new RemoteViews(context.getPackageName(), wide ? R.layout.widget_wide : R.layout.widget);

        if (wide) {
            float half = low ? 44 : Math.min(230, (room - 12) / 2), left = room - half - 12;
            int lines = low ? 1 : h < 190 ? 2 : 3;
            v.setImageViewBitmap(R.id.title, painter.title(title, h < 170 ? 0 : card.optInt("p"), left, lines, new float[] {22, 20, 17, 15, 13, 11}, low ? 1 : fs, density));
            v.setImageViewBitmap(R.id.picture, low ? painter.icons(lanes, half, 44, density) : painter.rows(lanes, half, inner, fs, density));
            v.setViewVisibility(R.id.back, View.VISIBLE);
            label(v, painter, left >= 165 * fs ? "Next blog" : "Next", fs, density);
        } else {
            int page = small && h < 190 ? 0 : card.optInt("p");
            Bitmap head = painter.title(title, page, room, small || w < 250 ? 2 : h >= 375 ? 1 : 2, small || w < 250 ? new float[] {20, 17, 15, 13, 11} : new float[] {22, 20, 17, 15}, fs, density);
            float area = inner - 48 - 8 - head.getHeight() * 160f / head.getDensity();
            boolean full = room >= 250 && area >= 200;
            v.setImageViewBitmap(R.id.title, head);
            v.setViewVisibility(R.id.picture, area >= 24 ? View.VISIBLE : View.INVISIBLE);
            if (area >= 24) v.setImageViewBitmap(R.id.picture, full ? painter.picture(card.optJSONArray("draw"), room, area, fs, density) : small ? painter.icons(lanes, room, area, density) : painter.rows(lanes, room, area, fs, density));
            v.setViewVisibility(R.id.back, small ? View.GONE : View.VISIBLE);
            label(v, painter, room >= (small ? 104 : 150) * fs ? "Next blog" : "Next", fs, density);
        }
        v.setContentDescription(R.id.card, title + ". " + card.optString("idea") + ". Read the blog");
        v.setContentDescription(R.id.next, "Next blog");
        v.setBoolean(R.id.back, "setEnabled", place > 0);
        v.setInt(R.id.back, "setImageAlpha", place > 0 ? 255 : 90);
        Intent open = new Intent(context, MainActivity.class).setData(Uri.parse("blog:" + blogs.list.get(index).id)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent read = PendingIntent.getActivity(context, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | IMMUTABLE);
        v.setOnClickPendingIntent(R.id.card, read);
        if (wide) v.setOnClickPendingIntent(R.id.picture, read);
        v.setOnClickPendingIntent(R.id.next, press(context, NEXT, id));
        v.setOnClickPendingIntent(R.id.back, press(context, BACK, id));
        return v;
    }

    private static void label(RemoteViews v, Painter painter, String text, float fs, float density) {
        v.setImageViewBitmap(R.id.label, painter.label(text, 15 * fs, 0xFFFFFFFF, density));
    }
}
