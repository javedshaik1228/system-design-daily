package io.github.javedshaik1228.systemdesigndaily;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.DashPathEffect;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Typeface;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

/** Draws the illustrations. A drawing is a list of steps on a field of 346 x 304. All sizes are in dp: scale the canvas first. */
final class Painter {
    static final float FIELD_W = 346, FIELD_H = 304;
    static final int INK = 0xFF1C1C1E, TEXT = 0xFF2C2C30, SOFT = 0xFF6C6C70, ACCENT = 0xFF0A62D6, GROUP = 0xFFEDEDF2, LINE = 0xFFD6D6DB;
    private static Painter one;

    final Typeface regular, medium, semibold;
    private final JSONObject icons;

    static synchronized Painter get(Context context) {
        if (one == null) one = new Painter(context.getApplicationContext());
        return one;
    }

    private Painter(Context context) {
        regular = Typeface.createFromAsset(context.getAssets(), "geist-regular.ttf");
        medium = Typeface.createFromAsset(context.getAssets(), "geist-medium.ttf");
        semibold = Typeface.createFromAsset(context.getAssets(), "geist-semibold.ttf");
        try {
            icons = new JSONObject(Blogs.asset(context, "icons.json"));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    private static Paint solid(int color) {
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(color);
        return p;
    }

    private static Paint stroke(int color, float width) {
        Paint p = solid(color);
        p.setStyle(Paint.Style.STROKE);
        p.setStrokeWidth(width);
        p.setStrokeCap(Paint.Cap.ROUND);
        return p;
    }

    Paint letters(float size, int color) {
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.SUBPIXEL_TEXT_FLAG);
        p.setTypeface(medium);
        p.setTextSize(size);
        p.setColor(color);
        return p;
    }

    static List<String> wrap(String text, Paint p, float room) {
        List<String> out = new ArrayList<>();
        String line = "";
        for (String word : text.split(" ")) {
            String more = line.isEmpty() ? word : line + " " + word;
            if (!line.isEmpty() && p.measureText(more) > room) {
                out.add(line);
                line = word;
            } else line = more;
        }
        out.add(line);
        return out;
    }

    private static boolean fits(List<String> lines, Paint p, float room) {
        for (String line : lines) if (p.measureText(line) > room) return false;
        return true;
    }

    /** Draws one illustration into w x h. Steps that this version doesn't know are skipped. */
    void stage(Canvas c, float w, float h, float fontScale, JSONArray steps) {
        // On a wide screen the whole picture grows, its words too. In a narrow cell it shrinks.
        float fit = Math.min(w / FIELD_W, h / FIELD_H), grow = w < FIELD_W ? w / FIELD_W : Math.max(1, fit);
        c.save();
        c.scale(grow, grow);
        w /= grow;
        h /= grow;
        float sx = w / FIELD_W, sy = h / FIELD_H, s = Math.min(sx, sy), fs = Math.min(fontScale, 1.3f);
        // First the shapes, then the icons, then the words.
        for (int layer = 0; layer < 3; layer++) {
            for (int i = 0; i < steps.length(); i++) {
                JSONArray a = steps.optJSONArray(i);
                if (a == null) continue;
                String name = a.optString(0);
                int own = name.equals("icon") ? 1 : name.equals("text") ? 2 : 0;
                if (own != layer) continue;
                try {
                    step(c, name, a, sx, sy, s, fs);
                } catch (RuntimeException e) {
                    android.util.Log.w("Painter", "skipped " + name, e);
                }
            }
        }
        c.restore();
    }

    private static float num(JSONArray a, int i) {
        return num(a, i, 0);
    }

    private static float num(JSONArray a, int i, float other) {
        double v = a.isNull(i) ? other : a.optDouble(i, other);
        return (float) v;
    }

    private static int ink(JSONArray a, int i) {
        return Color.parseColor(a.optString(i));
    }

    private static void dash(Paint p, JSONArray d) {
        if (d != null && d.length() >= 2) p.setPathEffect(new DashPathEffect(new float[] {num(d, 0), num(d, 1)}, 0));
    }

    private static Path points(JSONArray list, float sx, float sy) {
        Path path = new Path();
        for (int i = 0; i < list.length(); i++) {
            JSONArray q = list.optJSONArray(i);
            if (i == 0) path.moveTo(num(q, 0) * sx, num(q, 1) * sy);
            else path.lineTo(num(q, 0) * sx, num(q, 1) * sy);
        }
        return path;
    }

    private void step(Canvas c, String name, JSONArray a, float sx, float sy, float s, float fs) {
        switch (name) {
            case "box": {
                float r = num(a, 6, 8) * s, x = num(a, 1) * sx, y = num(a, 2) * sy;
                RectF box = new RectF(x, y, x + num(a, 3) * sx, y + num(a, 4) * sy);
                r = Math.min(r, Math.min(box.width(), box.height()) / 2);
                c.drawRoundRect(box, r, r, solid(ink(a, 5)));
                break;
            }
            case "frame": {
                float r = num(a, 6, 8) * s, x = num(a, 1) * sx, y = num(a, 2) * sy;
                RectF box = new RectF(x, y, x + num(a, 3) * sx, y + num(a, 4) * sy);
                r = Math.min(r, Math.min(box.width(), box.height()) / 2);
                Paint p = stroke(ink(a, 5), num(a, 7, 2));
                p.setStrokeCap(Paint.Cap.BUTT);
                dash(p, a.optJSONArray(8));
                c.drawRoundRect(box, r, r, p);
                break;
            }
            case "dot":
                c.drawCircle(num(a, 1) * sx, num(a, 2) * sy, num(a, 3) * s, solid(ink(a, 4)));
                break;
            case "line": {
                Paint p = stroke(ink(a, 2), num(a, 3, 2.4f));
                dash(p, a.optJSONArray(4));
                c.drawPath(points(a.optJSONArray(1), sx, sy), p);
                break;
            }
            case "shape": {
                Path path = points(a.optJSONArray(1), sx, sy);
                path.close();
                c.drawPath(path, solid(ink(a, 2)));
                break;
            }
            case "arrow": {
                float x1 = num(a, 1) * sx, y1 = num(a, 2) * sy, x2 = num(a, 3) * sx, y2 = num(a, 4) * sy, q = 7 * s;
                int color = ink(a, 5);
                float width = num(a, 6, 2.6f);
                Paint p = stroke(color, width);
                dash(p, a.optJSONArray(7));
                Path line = new Path();
                line.moveTo(x1, y1);
                line.lineTo(x2, y2);
                c.drawPath(line, p);
                double t = Math.atan2(y2 - y1, x2 - x1);
                Path head = new Path();
                head.moveTo(x2 - q * (float) Math.cos(t - 0.55), y2 - q * (float) Math.sin(t - 0.55));
                head.lineTo(x2, y2);
                head.lineTo(x2 - q * (float) Math.cos(t + 0.55), y2 - q * (float) Math.sin(t + 0.55));
                c.drawPath(head, stroke(color, width));
                break;
            }
            case "venn":
                venn(c, num(a, 1) * sx, num(a, 2) * sy, s, a.optString(3));
                break;
            case "icon": {
                float z = num(a, 4) * s;
                icon(c, a.optString(1), num(a, 2) * sx - z / 2, num(a, 3) * sy - z / 2, z);
                break;
            }
            case "text": {
                float room = num(a, 4) * sx, size = num(a, 5, 13) * fs;
                int most = (int) num(a, 9, 2);
                Paint p = letters(size, ink(a, 7));
                String words = a.optString(1);
                List<String> lines = wrap(words, p, room);
                while (size > 8 && (lines.size() > most || !fits(lines, p, room))) {
                    size *= 0.95f;
                    p.setTextSize(size);
                    lines = wrap(words, p, room);
                }
                boolean left = "l".equals(a.optString(8));
                for (int i = 0; i < lines.size(); i++) {
                    float x = num(a, 2) * sx - (left ? 0 : p.measureText(lines.get(i)) / 2);
                    c.drawText(lines.get(i), x, num(a, 3) * sy + (i - (lines.size() - 1) / 2f) * size * 1.28f + size * 0.35f, p);
                }
                break;
            }
            default:
        }
    }

    private void venn(Canvas c, float x, float y, float s, String keep) {
        float r = 31 * s, a = x - 19 * s, b = x + 19 * s;
        int white = 0xFFFFFDF7;
        c.drawCircle(a, y, r, solid(keep.contains("a") ? 0xFF8FB3DC : white));
        c.drawCircle(b, y, r, solid(keep.contains("b") ? 0xFFE08E76 : white));
        Path ring = new Path();
        ring.addCircle(a, y, r, Path.Direction.CW);
        c.save();
        c.clipPath(ring);
        c.drawCircle(b, y, r, solid(0xFF256B56));
        c.restore();
        c.drawCircle(a, y, r, stroke(0xFF1F2A3A, 2));
        c.drawCircle(b, y, r, stroke(0xFF1F2A3A, 2));
    }

    /** Draws an icon, made on a field of 48 x 48, with its top left corner at x, y. */
    void icon(Canvas c, String name, float x, float y, float size) {
        JSONArray ops = icons.optJSONArray(name);
        if (ops == null) return;
        c.save();
        c.translate(x, y);
        c.scale(size / 48, size / 48);
        for (int i = 0; i < ops.length(); i++) {
            JSONArray o = ops.optJSONArray(i);
            switch (o.optString(0)) {
                case "box": {
                    RectF q = new RectF(num(o, 1), num(o, 2), num(o, 1) + num(o, 3), num(o, 2) + num(o, 4));
                    float r = Math.min(num(o, 5), Math.min(q.width(), q.height()) / 2);
                    c.drawRoundRect(q, r, r, solid(ink(o, 6)));
                    break;
                }
                case "dot":
                    c.drawCircle(num(o, 1), num(o, 2), num(o, 3), solid(ink(o, 4)));
                    break;
                case "oval":
                    c.drawOval(new RectF(num(o, 1), num(o, 2), num(o, 1) + num(o, 3), num(o, 2) + num(o, 4)), solid(ink(o, 5)));
                    break;
                case "fill":
                    c.drawPath(path(o.optString(1)), solid(ink(o, 2)));
                    break;
                case "pen":
                    c.drawPath(path(o.optString(1)), stroke(ink(o, 2), num(o, 3)));
                    break;
                default:
            }
        }
        c.restore();
    }

    /** Reads a path made of M, L, C, Q and Z with absolute places. */
    static Path path(String text) {
        Path path = new Path();
        int i = 0, n = text.length();
        while (i < n) {
            char op = text.charAt(i++);
            if (op == ' ') continue;
            if (op == 'Z') {
                path.close();
                continue;
            }
            int from = i;
            while (i < n && "MLCQZ".indexOf(text.charAt(i)) < 0) i++;
            String body = text.substring(from, i).replace("-", " -").trim();
            String[] parts = body.split("\\s+");
            float[] v = new float[parts.length];
            for (int k = 0; k < v.length; k++) v[k] = Float.parseFloat(parts[k]);
            int step = op == 'C' ? 6 : op == 'Q' ? 4 : 2;
            for (int k = 0; k + step <= v.length; k += step) {
                if (op == 'M' && k == 0) path.moveTo(v[0], v[1]);
                else if (op == 'C') path.cubicTo(v[k], v[k + 1], v[k + 2], v[k + 3], v[k + 4], v[k + 5]);
                else if (op == 'Q') path.quadTo(v[k], v[k + 1], v[k + 2], v[k + 3]);
                else path.lineTo(v[k], v[k + 1]);
            }
        }
        return path;
    }

    // PICTURES FOR THE WIDGET. A widget can't use a font of the app, so its words are pictures too.

    /** A bitmap of w x h dp, and the canvas for it in dp. Large ones get fewer pixels, since a widget has a limit. */
    static final class Sheet {
        static volatile float most = 1300000f; // pixels
        final Bitmap bitmap;
        final Canvas canvas;

        Sheet(float w, float h, float density) {
            float k = Math.min(density, (float) Math.sqrt(most / Math.max(1, w * h)));
            bitmap = Bitmap.createBitmap(Math.max(1, (int) Math.ceil(w * k)), Math.max(1, (int) Math.ceil(h * k)), Bitmap.Config.ARGB_8888);
            bitmap.setDensity(Math.round(k * 160));
            canvas = new Canvas(bitmap);
            canvas.scale(k, k);
        }
    }

    static float lead(float size) {
        return size * (size > 16 ? 1.22f : 1.34f);
    }

    /** The largest of the sizes at which the text fits the room in as many lines. */
    float fit(String text, float room, int lines, float[] sizes, float fontScale) {
        for (float size : sizes) {
            Paint p = letters(size * fontScale, INK);
            List<String> all = wrap(text, p, room);
            if (all.size() <= lines && fits(all, p, room)) return size * fontScale;
        }
        return sizes[sizes.length - 1];
    }

    /** The title, with the page of the book under it. */
    Bitmap title(String title, int page, float w, int lines, float[] sizes, float fontScale, float density) {
        float size = fit(title, w, lines, sizes, fontScale), small = 13 * fontScale;
        Paint p = letters(size, INK);
        List<String> all = wrap(title, p, w);
        float h = all.size() * lead(size) + (page > 0 ? lead(small) : 0);
        Sheet sheet = new Sheet(w, h, density);
        for (int i = 0; i < all.size(); i++) sheet.canvas.drawText(all.get(i), 0, lead(size) * (i + 0.5f) + size * 0.35f, p);
        if (page > 0) sheet.canvas.drawText("Page " + page, 0, h - lead(small) / 2 + small * 0.35f, letters(small, SOFT));
        return sheet.bitmap;
    }

    Bitmap label(String text, float size, int color, float density) {
        Paint p = letters(size, color);
        Sheet sheet = new Sheet(p.measureText(text) + 2, lead(size), density);
        sheet.canvas.drawText(text, 1, lead(size) / 2 + size * 0.35f, p);
        return sheet.bitmap;
    }

    Bitmap picture(JSONArray draw, float w, float h, float fontScale, float density) {
        Sheet sheet = new Sheet(w, h, density);
        stage(sheet.canvas, w, h, fontScale, draw);
        return sheet.bitmap;
    }

    /** The idea in 3 short rows, where a drawing has no room. */
    Bitmap rows(JSONArray lanes, float w, float h, float fontScale, float density) {
        Sheet sheet = new Sheet(w, h, density);
        Canvas c = sheet.canvas;
        c.drawRoundRect(new RectF(0, 0, w, h), 16, 16, solid(GROUP));
        int n = lanes.length();
        float each = h / Math.max(1, n), icon = Math.min(34, each - 12), size = 13 * fontScale;
        boolean words = w >= icon + 36 + 68 * fontScale;
        for (int i = 0; i < n; i++) {
            JSONArray lane = lanes.optJSONArray(i);
            float mid = each * (i + 0.5f);
            icon(c, lane.optString(2), words ? 12 : (w - icon) / 2, mid - icon / 2, icon);
            float start = words ? icon + 24 : 12;
            if (i > 0) c.drawRect(start, each * i - 0.5f, w, each * i + 0.5f, solid(LINE));
            if (!words) continue;
            float z = size, room = w - start - 12;
            Paint p = letters(z, INK);
            List<String> lines = wrap(lane.optString(0), p, room);
            while (z > 9 && (lines.size() * z * 1.3f > each - 4 || !fits(lines, p, room))) {
                z *= 0.95f;
                p.setTextSize(z);
                lines = wrap(lane.optString(0), p, room);
            }
            for (int k = 0; k < lines.size(); k++) c.drawText(lines.get(k), start, mid + (k - (lines.size() - 1) / 2f) * z * 1.3f + z * 0.35f, p);
        }
        return sheet.bitmap;
    }

    /** The icons of the blog side by side, for the smallest cells. */
    Bitmap icons(JSONArray lanes, float w, float h, float density) {
        float size = Math.min(52, h);
        int n = Math.max(1, Math.min(lanes.length(), (int) ((w + 12) / (size + 12))));
        Sheet sheet = new Sheet(w, h, density);
        for (int i = 0; i < n; i++) icon(sheet.canvas, lanes.optJSONArray(i).optString(2), i * (size + 12), 0, size);
        return sheet.bitmap;
    }
}
