package io.github.javedshaik1228.systemdesigndaily;

import android.content.Context;
import android.graphics.Canvas;
import android.view.View;
import org.json.JSONArray;
import org.json.JSONObject;

/** Shows the drawing of a blog, or one icon. */
final class DrawingView extends View {
    private JSONArray draw;
    private String icon;

    DrawingView(Context context) {
        super(context);
    }

    void show(JSONObject card) {
        draw = card.optJSONArray("draw");
        setContentDescription("Drawing: " + card.optString("idea"));
        invalidate();
    }

    void show(String name) {
        icon = name;
        setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
        invalidate();
    }

    @Override
    protected void onMeasure(int wide, int high) {
        int w = MeasureSpec.getSize(wide);
        if (icon != null || MeasureSpec.getMode(high) == MeasureSpec.EXACTLY) setMeasuredDimension(w, MeasureSpec.getSize(high));
        else setMeasuredDimension(w, Math.round(w * Painter.FIELD_H / Painter.FIELD_W));
    }

    @Override
    protected void onDraw(Canvas canvas) {
        float density = getResources().getDisplayMetrics().density, w = getWidth() / density, h = getHeight() / density;
        Painter painter = Painter.get(getContext());
        canvas.save();
        canvas.scale(density, density);
        if (icon != null) painter.icon(canvas, icon, 0, 0, Math.min(w, h));
        else if (draw != null) painter.stage(canvas, w, h, Math.max(1, getResources().getConfiguration().fontScale), draw);
        canvas.restore();
    }
}
