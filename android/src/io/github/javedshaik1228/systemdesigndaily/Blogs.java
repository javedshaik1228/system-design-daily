package io.github.javedshaik1228.systemdesigndaily;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URL;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.TimeZone;
import javax.net.ssl.HttpsURLConnection;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** All blogs. They come with the app; new and changed ones are fetched from the repo and kept in the app's files. */
final class Blogs {
    static final String HOME = "https://raw.githubusercontent.com/javedshaik1228/system-design-daily/main/cards/";
    private static final long START = 20803; // December 16, 2026, the day of blog 1
    private static final int MOST = 200000; // the largest file that is taken, in bytes
    private static volatile Blogs now;

    /** One line of the list. key changes when the blog does. */
    static final class Entry {
        final String id, title, key;

        Entry(String id, String title, String hash) {
            this.id = id;
            this.title = title;
            this.key = id + "." + hash;
        }
    }

    final List<Entry> list;
    private final Map<String, JSONObject> cards;

    private Blogs(List<Entry> list, Map<String, JSONObject> cards) {
        this.list = Collections.unmodifiableList(list);
        this.cards = cards;
    }

    static Blogs get(Context context) {
        Blogs b = now;
        if (b != null) return b;
        synchronized (Blogs.class) {
            if (now == null) now = read(context.getApplicationContext());
            return now;
        }
    }

    JSONObject card(int index) {
        return cards.get(list.get(index).key);
    }

    /** The blog of today for a place that the person has moved by turn. */
    static int place(int turn) {
        Calendar c = Calendar.getInstance(), utc = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
        utc.clear();
        utc.set(c.get(Calendar.YEAR), c.get(Calendar.MONTH), c.get(Calendar.DATE));
        return (int) Math.max(0, utc.getTimeInMillis() / 86400000L - START) + turn;
    }

    private static File folder(Context context) {
        return new File(context.getFilesDir(), "cards");
    }

    private static Blogs read(Context context) {
        try {
            JSONObject all = new JSONObject(asset(context, "blogs.json")), inside = all.getJSONObject("cards");
            List<Entry> list = entries(all.getJSONArray("list"));
            Map<String, JSONObject> cards = new HashMap<>();
            for (Entry e : list) cards.put(e.key, inside.getJSONObject(e.id));
            File index = new File(folder(context), "index.json");
            if (index.exists()) {
                try {
                    List<Entry> newer = entries(new JSONArray(text(new FileInputStream(index))));
                    Map<String, JSONObject> found = new HashMap<>(cards);
                    for (Entry e : newer) if (!found.containsKey(e.key)) found.put(e.key, good(text(new FileInputStream(new File(folder(context), e.key + ".json")))));
                    // After an update of the app its own list can be the newer one.
                    if (newer.size() >= list.size()) return new Blogs(newer, found);
                } catch (IOException | JSONException e) {
                    android.util.Log.w("Blogs", "the fetched blogs can't be read", e);
                }
            }
            return new Blogs(list, cards);
        } catch (IOException | JSONException e) {
            throw new IllegalStateException(e);
        }
    }

    private static List<Entry> entries(JSONArray a) throws JSONException {
        List<Entry> out = new ArrayList<>();
        for (int i = 0; i < a.length(); i++) {
            JSONArray e = a.getJSONArray(i);
            // The id and the hash become part of a file's name.
            if (!e.getString(0).matches("[a-z0-9-]{1,60}") || !e.getString(2).matches("[a-z0-9]{1,40}")) throw new JSONException("entry " + i);
            out.add(new Entry(e.getString(0), e.getString(1), e.getString(2)));
        }
        if (out.isEmpty()) throw new JSONException("no entries");
        return out;
    }

    private static JSONObject good(String text) throws JSONException {
        JSONObject c = new JSONObject(text);
        if (c.getString("t").isEmpty() || c.getString("idea").isEmpty() || c.getJSONArray("draw").length() == 0 || c.getJSONArray("read").length() == 0 || c.getJSONArray("ask").length() == 0) throw new JSONException("card");
        JSONArray lanes = c.getJSONArray("lanes");
        if (lanes.length() != 3) throw new JSONException("lanes");
        for (int i = 0; i < 3; i++) lanes.getJSONArray(i).getString(2);
        return c;
    }

    /** Fetches what is new. Not on the main thread. Returns true if the list or a blog has changed. */
    static synchronized boolean sync(Context context) throws IOException, JSONException {
        Blogs old = get(context);
        String index = fetch("index.json");
        List<Entry> list = entries(new JSONArray(index));
        Map<String, JSONObject> cards = new HashMap<>();
        File dir = folder(context);
        if (!dir.isDirectory() && !dir.mkdirs()) throw new IOException("no folder");
        boolean changed = list.size() != old.list.size();
        Set<String> keep = new HashSet<>();
        for (int i = 0; i < list.size(); i++) {
            Entry e = list.get(i);
            keep.add(e.key + ".json");
            JSONObject card = old.cards.get(e.key);
            if (!changed && !old.list.get(i).key.equals(e.key)) changed = true;
            if (card == null) {
                String text = fetch(e.id + ".json");
                card = good(text);
                write(new File(dir, e.key + ".json"), text);
            }
            cards.put(e.key, card);
        }
        if (changed) {
            write(new File(dir, "index.json"), index); // last, so the list never names a blog that isn't here
            now = new Blogs(list, cards);
            File[] files = dir.listFiles();
            if (files != null) for (File f : files) if (!keep.contains(f.getName()) && !f.getName().equals("index.json")) f.delete();
        }
        prefs(context).edit().putLong("synced", System.currentTimeMillis()).apply();
        return changed;
    }

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("app", Context.MODE_PRIVATE);
    }

    private static String fetch(String path) throws IOException {
        HttpsURLConnection c = (HttpsURLConnection) new URL(HOME + path).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(15000);
        try {
            if (c.getResponseCode() != 200) throw new IOException(path + ": status " + c.getResponseCode());
            return text(c.getInputStream());
        } finally {
            c.disconnect();
        }
    }

    private static void write(File file, String text) throws IOException {
        File part = new File(file.getPath() + ".part");
        try (FileOutputStream out = new FileOutputStream(part)) {
            out.write(text.getBytes("UTF-8"));
        }
        if (!part.renameTo(file)) throw new IOException("can't write " + file.getName());
    }

    static String asset(Context context, String name) throws IOException {
        return text(context.getAssets().open(name), 20000000);
    }

    private static String text(InputStream in) throws IOException {
        return text(in, MOST);
    }

    private static String text(InputStream in, int most) throws IOException {
        try (InputStream from = in) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] part = new byte[16384];
            for (int n; (n = from.read(part)) > 0; ) {
                out.write(part, 0, n);
                if (out.size() > most) throw new IOException("too large");
            }
            return out.toString("UTF-8");
        }
    }
}
