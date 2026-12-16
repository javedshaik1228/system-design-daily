package host;

import android.app.Activity;
import android.appwidget.AppWidgetHost;
import android.appwidget.AppWidgetHostView;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.FrameLayout;

/** A stand-in for a launcher: shows the widget at w x h dp. Only for tests. */
public class Host extends Activity {
    private AppWidgetHost host;
    private AppWidgetHostView view;
    private FrameLayout root;
    private int id;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        root = new FrameLayout(this);
        root.setBackgroundColor(0xFF6F8BA8);
        setContentView(root);
        host = new AppWidgetHost(this, 7);
        AppWidgetManager m = AppWidgetManager.getInstance(this);
        id = host.allocateAppWidgetId();
        ComponentName widget = new ComponentName("io.github.javedshaik1228.systemdesigndaily", "io.github.javedshaik1228.systemdesigndaily.DailyWidget");
        android.util.Log.i("HOST", "bound " + m.bindAppWidgetIdIfAllowed(id, widget));
        view = host.createView(this, id, m.getAppWidgetInfo(id));
        view.setPadding(0, 0, 0, 0);
        root.addView(view);
        size(getIntent());
        host.startListening();
    }

    @Override
    protected void onNewIntent(Intent i) {
        size(i);
    }

    private void size(Intent i) {
        int w = i.getIntExtra("w", 360), h = i.getIntExtra("h", 420);
        float d = getResources().getDisplayMetrics().density;
        view.setLayoutParams(new FrameLayout.LayoutParams(Math.round(w * d), Math.round(h * d), Gravity.CENTER));
        view.updateAppWidgetSize(null, w, h, w, h);
    }
}
