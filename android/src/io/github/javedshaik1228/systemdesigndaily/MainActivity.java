package io.github.javedshaik1228.systemdesigndaily;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Bundle;
import android.text.Editable;
import android.text.InputType;
import android.text.TextWatcher;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.accessibility.AccessibilityNodeInfo;
import android.view.inputmethod.EditorInfo;
import android.view.inputmethod.InputMethodManager;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageButton;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/** The app: a home page with the blog of today and a list of all, and a page to read one. */
public class MainActivity extends Activity {
    private static final int MATCH = ViewGroup.LayoutParams.MATCH_PARENT, WRAP = ViewGroup.LayoutParams.WRAP_CONTENT;
    private Painter painter;
    private FrameLayout root;
    private View home, reader;
    private ScrollView homeScroll;
    private LinearLayout rowsBox;
    private EditText search;
    private Blogs shown;
    private DrawingView todayDrawing;
    private TextView todayTitle, todayIdea, addWidget, none, status;
    private String open; // the id of the blog that is being read
    private boolean interview;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        painter = Painter.get(this);
        root = new FrameLayout(this);
        setContentView(root);
        root.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | 0x10); // 0x10: dark buttons in the navigation bar
        home = home();
        root.addView(home);
        if (saved != null) {
            interview = saved.getBoolean("interview");
            open = saved.getString("open");
        } else open = wanted(getIntent());
        if (open != null) read(open);
        SyncJob.plan(this);
        if (System.currentTimeMillis() - Blogs.prefs(this).getLong("synced", 0) > 6 * 3600000L) sync(false);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String id = wanted(intent);
        if (id == null) return;
        interview = false;
        read(id);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        out.putString("open", open);
        out.putBoolean("interview", interview);
    }

    @Override
    protected void onResume() {
        super.onResume();
        fill();
    }

    @Override
    public void onBackPressed() {
        if (reader != null) close();
        else super.onBackPressed();
    }

    private static String wanted(Intent intent) {
        Uri data = intent == null ? null : intent.getData();
        return data != null && "blog".equals(data.getScheme()) ? data.getSchemeSpecificPart() : null;
    }

    // SMALL PARTS

    private int dp(float v) {
        return Math.round(v * getResources().getDisplayMetrics().density);
    }

    private TextView text(String words, float size, int color, Typeface face) {
        TextView t = new TextView(this);
        t.setText(words);
        t.setTextSize(size);
        t.setTextColor(color);
        t.setTypeface(face);
        return t;
    }

    private static LinearLayout.LayoutParams at(int w, int h, int top) {
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(w, h);
        p.topMargin = top;
        return p;
    }

    private LinearLayout column() {
        LinearLayout c = new LinearLayout(this);
        c.setOrientation(LinearLayout.VERTICAL);
        return c;
    }

    /** Keeps lines short enough to read on wide screens. */
    private int side() {
        float w = getResources().getConfiguration().screenWidthDp;
        return dp(w > 632 ? (w - 600) / 2 : 16);
    }

    private TextView button(String words, boolean main) {
        TextView b = text(words, 16, main ? 0xFFFFFFFF : Painter.INK, painter.semibold);
        b.setGravity(Gravity.CENTER);
        b.setBackgroundResource(main ? R.drawable.button : R.drawable.quiet);
        b.setMinHeight(dp(48));
        b.setPadding(dp(16), dp(8), dp(16), dp(8));
        b.setClickable(true);
        b.setFocusable(true);
        b.setAccessibilityDelegate(new View.AccessibilityDelegate() {
            @Override
            public void onInitializeAccessibilityNodeInfo(View host, AccessibilityNodeInfo info) {
                super.onInitializeAccessibilityNodeInfo(host, info);
                info.setClassName("android.widget.Button");
            }
        });
        return b;
    }

    private static void heading(View v) {
        // setAccessibilityHeading came with Android 9, after the classes that this is built with.
        try {
            View.class.getMethod("setAccessibilityHeading", boolean.class).invoke(v, true);
        } catch (ReflectiveOperationException e) {
            Log.d("MainActivity", "no headings here");
        }
    }

    // THE HOME PAGE

    private View home() {
        homeScroll = new ScrollView(this);
        LinearLayout head = column();
        head.setPadding(side(), 0, side(), dp(24));
        head.setFocusableInTouchMode(true); // takes the first focus, so the keyboard stays away until the search is tapped
        TextView name = text(getString(R.string.app), 30, Painter.INK, painter.semibold);
        heading(name);
        head.addView(name, at(MATCH, WRAP, dp(24)));

        LinearLayout today = column();
        today.setBackgroundResource(R.drawable.group);
        today.setPadding(dp(16), dp(16), dp(16), dp(16));
        today.addView(text("Today", 14, Painter.SOFT, painter.medium));
        todayTitle = text("", 22, Painter.INK, painter.semibold);
        today.addView(todayTitle, at(MATCH, WRAP, dp(2)));
        todayDrawing = new DrawingView(this);
        today.addView(todayDrawing, at(MATCH, WRAP, dp(12)));
        todayIdea = text("", 15, Painter.TEXT, painter.regular);
        today.addView(todayIdea, at(MATCH, WRAP, dp(12)));
        today.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                interview = false;
                read(Blogs.get(MainActivity.this).list.get(today()).id);
            }
        });
        head.addView(today, at(MATCH, WRAP, dp(16)));

        addWidget = button("Add the widget to the Home Screen", true);
        addWidget.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                pin();
            }
        });
        head.addView(addWidget, at(MATCH, WRAP, dp(12)));

        TextView all = text("All blogs", 20, Painter.INK, painter.semibold);
        heading(all);
        head.addView(all, at(MATCH, WRAP, dp(28)));
        search = new EditText(this);
        search.setTypeface(painter.regular);
        search.setTextSize(16);
        search.setTextColor(Painter.INK);
        search.setHint("Search");
        search.setHintTextColor(0xFF5A5A5F);
        search.setSingleLine(true);
        search.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
        search.setImeOptions(EditorInfo.IME_ACTION_SEARCH | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
        search.setBackgroundResource(R.drawable.track);
        search.setMinHeight(dp(48));
        search.setPadding(dp(12), 0, dp(12), 0);
        search.setCompoundDrawablesRelativeWithIntrinsicBounds(R.drawable.search, 0, 0, 0);
        search.setCompoundDrawablePadding(dp(8));
        search.addTextChangedListener(new TextWatcher() {
            @Override
            public void beforeTextChanged(CharSequence s, int a, int b, int c) {}

            @Override
            public void onTextChanged(CharSequence s, int a, int b, int c) {}

            @Override
            public void afterTextChanged(Editable s) {
                find(s.toString());
                homeScroll.smoothScrollTo(0, search.getTop() - dp(12)); // room for what is found
            }
        });
        head.addView(search, at(MATCH, WRAP, dp(12)));
        none = text("", 15, Painter.SOFT, painter.regular);
        none.setVisibility(View.GONE);
        head.addView(none, at(MATCH, WRAP, dp(16)));
        rowsBox = column();
        head.addView(rowsBox, at(MATCH, WRAP, dp(8)));

        TextView check = button("Check for new blogs", false);
        check.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                sync(true);
            }
        });
        head.addView(check, at(MATCH, WRAP, dp(16)));
        status = text("", 14, Painter.SOFT, painter.regular);
        status.setGravity(Gravity.CENTER);
        status.setVisibility(View.GONE);
        head.addView(status, at(MATCH, WRAP, dp(12)));
        TextView about = text("Topics from ByteByteGo's Big Archive: System Design 2025. The texts and drawings were made for this app, which isn't affiliated with ByteByteGo.", 13, Painter.SOFT, painter.regular);
        about.setLineSpacing(0, 1.2f);
        head.addView(about, at(MATCH, WRAP, dp(16)));
        homeScroll.addView(head);
        return homeScroll;
    }

    private void hideKeyboard() {
        getSystemService(InputMethodManager.class).hideSoftInputFromWindow(root.getWindowToken(), 0);
    }

    private int today() {
        return Blogs.place(0) % Blogs.get(this).list.size();
    }

    private void fill() {
        JSONObject card = Blogs.get(this).card(today());
        todayTitle.setText(card.optString("t"));
        todayIdea.setText(card.optString("idea"));
        todayDrawing.show(card);
        addWidget.setVisibility(DailyWidget.ids(this).length == 0 ? View.VISIBLE : View.GONE);
        fillRows();
        find(search.getText().toString());
    }

    /** Asks the launcher to place the widget. These calls came with Android 8. */
    private void pin() {
        AppWidgetManager manager = AppWidgetManager.getInstance(this);
        try {
            if ((Boolean) AppWidgetManager.class.getMethod("isRequestPinAppWidgetSupported").invoke(manager)
                    && (Boolean) AppWidgetManager.class.getMethod("requestPinAppWidget", ComponentName.class, Bundle.class, android.app.PendingIntent.class).invoke(manager, new ComponentName(this, DailyWidget.class), null, null)) return;
        } catch (ReflectiveOperationException e) {
            Log.w("MainActivity", "can't ask for the widget", e);
        }
        Toast.makeText(this, "Hold an empty spot on your Home Screen, tap Widgets, and look for System Design Daily.", Toast.LENGTH_LONG).show();
    }

    private void sync(final boolean asked) {
        if (asked) say("Looking for new blogs…");
        final Context app = getApplicationContext();
        new Thread("sync") {
            @Override
            public void run() {
                boolean changed = false, failed = false;
                try {
                    changed = Blogs.sync(app);
                    if (changed) DailyWidget.showAll(app);
                } catch (Exception e) {
                    Log.w("MainActivity", "no new blogs", e);
                    failed = true;
                }
                final boolean isNew = changed, isBad = failed;
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (isDestroyed()) return;
                        if (isNew) fill();
                        if (asked) say(isBad ? "Couldn't reach GitHub. Check your connection and try again." : isNew ? "The blogs have been updated." : "You have all " + Blogs.get(app).list.size() + " blogs.");
                    }
                });
            }
        }.start();
    }

    private void say(String words) {
        status.setText(words);
        status.setVisibility(View.VISIBLE);
        status.announceForAccessibility(words);
    }

    /** One row for each blog. They are made once for each version of the list. */
    private void fillRows() {
        Blogs blogs = Blogs.get(this);
        if (blogs == shown) return;
        shown = blogs;
        rowsBox.removeAllViews();
        for (int i = 0; i < blogs.list.size(); i++) {
            final String id = blogs.list.get(i).id;
            JSONObject card = blogs.card(i);
            LinearLayout row = new LinearLayout(this);
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setMinimumHeight(dp(64));
            row.setPadding(0, dp(8), 0, dp(8));
            DrawingView icon = new DrawingView(this);
            icon.show(card.optJSONArray("lanes").optJSONArray(0).optString(2));
            row.addView(icon, new LinearLayout.LayoutParams(dp(36), dp(36)));
            LinearLayout words = column();
            words.addView(text(card.optString("t"), 16, Painter.INK, painter.medium));
            words.addView(text(card.optString("idea"), 14, Painter.SOFT, painter.regular));
            LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(0, WRAP, 1);
            p.setMarginStart(dp(16));
            row.addView(words, p);
            row.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    interview = false;
                    read(id);
                }
            });
            rowsBox.addView(row, MATCH, WRAP);
        }
    }

    private void find(String words) {
        String q = words.trim().toLowerCase(Locale.ROOT);
        boolean any = false;
        for (int i = 0; i < rowsBox.getChildCount(); i++) {
            boolean on = q.isEmpty() || matches(shown.card(i), q);
            rowsBox.getChildAt(i).setVisibility(on ? View.VISIBLE : View.GONE);
            any |= on;
        }
        none.setText("No blog matches “" + words.trim() + "”.");
        none.setVisibility(any ? View.GONE : View.VISIBLE);
    }

    private static boolean matches(JSONObject c, String q) {
        if ((c.optString("t") + " " + c.optString("idea")).toLowerCase(Locale.ROOT).contains(q)) return true;
        JSONArray lanes = c.optJSONArray("lanes");
        for (int i = 0; i < lanes.length(); i++) if (lanes.optJSONArray(i).optString(0).toLowerCase(Locale.ROOT).contains(q)) return true;
        return false;
    }

    // THE READING PAGE

    private void close() {
        root.removeView(reader);
        reader = null;
        open = null;
        getWindow().setStatusBarColor(0xFFF2F2F7);
        getWindow().setNavigationBarColor(0xFFF2F2F7);
        home.setVisibility(View.VISIBLE);
        fill();
    }

    private void read(String id) {
        hideKeyboard();
        Blogs blogs = Blogs.get(this);
        int index = 0;
        for (int i = 0; i < blogs.list.size(); i++) if (blogs.list.get(i).id.equals(id)) index = i;
        final int n = blogs.list.size(), here = index;
        final JSONObject card = blogs.card(index);
        open = blogs.list.get(index).id;

        LinearLayout page = column();
        page.setBackgroundColor(0xFFFFFFFF);
        page.setClickable(true);
        getWindow().setStatusBarColor(0xFFFFFFFF);
        getWindow().setNavigationBarColor(0xFFFFFFFF);

        LinearLayout bar = new LinearLayout(this);
        bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setPadding(side(), dp(8), side(), dp(8));
        ImageButton leave = new ImageButton(this);
        leave.setImageResource(R.drawable.arrow_left);
        leave.setBackgroundResource(R.drawable.quiet);
        leave.setContentDescription("All blogs");
        leave.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                close();
            }
        });
        bar.addView(leave, new LinearLayout.LayoutParams(dp(48), dp(48)));
        TextView place = text((index + 1) + " of " + n, 14, Painter.SOFT, painter.medium);
        place.setGravity(Gravity.END);
        bar.addView(place, new LinearLayout.LayoutParams(0, WRAP, 1));
        page.addView(bar);

        ScrollView scroll = new ScrollView(this);
        LinearLayout body = column();
        body.setPadding(side(), dp(4), side(), dp(32));
        TextView title = text(card.optString("t"), 26, Painter.INK, painter.semibold);
        heading(title);
        body.addView(title);
        if (card.optInt("p") > 0) body.addView(text("Page " + card.optInt("p"), 14, Painter.SOFT, painter.medium), at(MATCH, WRAP, dp(2)));
        DrawingView drawing = new DrawingView(this);
        drawing.show(card);
        body.addView(drawing, at(MATCH, WRAP, dp(16)));

        LinearLayout track = new LinearLayout(this);
        track.setBackgroundResource(R.drawable.track);
        track.setPadding(dp(2), dp(2), dp(2), dp(2));
        final TextView[] keys = {text("Read", 15, Painter.INK, painter.medium), text("Interview", 15, Painter.INK, painter.medium)};
        final LinearLayout words = column();
        for (int i = 0; i < 2; i++) {
            final boolean ask = i == 1;
            keys[i].setGravity(Gravity.CENTER);
            keys[i].setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    interview = ask;
                    words(words, card, keys);
                }
            });
            track.addView(keys[i], new LinearLayout.LayoutParams(0, dp(44), 1));
        }
        body.addView(track, at(MATCH, WRAP, dp(20)));
        body.addView(words, at(MATCH, WRAP, dp(20)));
        words(words, card, keys);
        scroll.addView(body);
        page.addView(scroll, new LinearLayout.LayoutParams(MATCH, 0, 1));

        LinearLayout foot = new LinearLayout(this);
        foot.setPadding(side(), dp(8), side(), dp(12));
        TextView before = button("Previous", false), next = button("Next blog", true);
        before.setOnClickListener(turn((here + n - 1) % n));
        next.setOnClickListener(turn((here + 1) % n));
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(0, WRAP, 1);
        p.setMarginEnd(dp(8));
        foot.addView(before, p);
        foot.addView(next, new LinearLayout.LayoutParams(0, WRAP, 2));
        page.addView(foot);

        if (reader != null) root.removeView(reader);
        reader = page;
        root.addView(page, MATCH, MATCH);
        home.setVisibility(View.GONE);
    }

    private View.OnClickListener turn(final int to) {
        return new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                read(Blogs.get(MainActivity.this).list.get(to).id);
            }
        };
    }

    /** The text: a list in which a string is a heading and a list holds the sentences of one paragraph. */
    private void words(LinearLayout into, JSONObject card, TextView[] keys) {
        for (int i = 0; i < 2; i++) {
            boolean on = interview == (i == 1);
            keys[i].setSelected(on);
            keys[i].setTextColor(on ? Painter.INK : 0xFF5A5A5F);
            keys[i].setBackgroundResource(on ? R.drawable.key_on : 0);
        }
        into.removeAllViews();
        JSONArray parts = card.optJSONArray(interview ? "ask" : "read");
        for (int i = 0; i < parts.length(); i++) {
            JSONArray sentences = parts.optJSONArray(i);
            TextView t;
            if (sentences == null) {
                t = text(parts.optString(i), 18, Painter.INK, painter.semibold);
                heading(t);
                into.addView(t, at(MATCH, WRAP, i == 0 ? 0 : dp(28)));
            } else {
                StringBuilder all = new StringBuilder();
                for (int k = 0; k < sentences.length(); k++) all.append(k == 0 ? "" : " ").append(sentences.optString(k));
                boolean strong = interview && (all.indexOf("Q: ") == 0 || all.indexOf("Say this") == 0);
                t = text(all.toString(), 16.5f, strong ? Painter.INK : Painter.TEXT, strong ? painter.semibold : painter.regular);
                t.setLineSpacing(0, 1.25f);
                into.addView(t, at(MATCH, WRAP, i == 0 ? 0 : strong ? dp(24) : dp(interview ? 6 : 14)));
            }
            t.setTextIsSelectable(true);
        }
    }
}
