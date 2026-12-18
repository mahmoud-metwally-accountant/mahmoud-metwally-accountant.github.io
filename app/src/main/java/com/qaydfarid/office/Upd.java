package com.qaydfarid.office;
/* فحص التحديثات: بيقرا app.json من موقعك، ولو فيه نسخة أحدث بينزّلها ويفتح شاشة التثبيت فوق القديمة. إبداع – المحاسب محمود متولي */
import android.content.Context;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import org.json.JSONObject;
final class Upd {
    static final String INFO = "https://mahmoud-metwally-accountant.github.io/qf/me/app.json";
    static final String HOST = "https://mahmoud-metwally-accountant.github.io/";
    static final class Info { int v; String name = "", url = "", sha = "", notes = ""; }
    static int mine(Context c) {
        try { return (int) androidx.core.content.pm.PackageInfoCompat.getLongVersionCode(c.getPackageManager().getPackageInfo(c.getPackageName(), 0)); } catch (Exception e) { return 0; }
    }
    static Info check(int timeoutMs) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(INFO + "?t=" + System.currentTimeMillis()).openConnection();
        h.setConnectTimeout(timeoutMs); h.setReadTimeout(timeoutMs); h.setUseCaches(false);
        try (InputStream in = h.getInputStream()) {
            ByteArrayOutputStream b = new ByteArrayOutputStream(); byte[] buf = new byte[4096]; int n;
            while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
            JSONObject j = new JSONObject(b.toString("UTF-8"));
            Info i = new Info(); i.v = j.optInt("v"); i.name = j.optString("name"); i.url = j.optString("url"); i.sha = j.optString("sha256").toLowerCase(); i.notes = j.optString("notes");
            if (!i.url.startsWith(HOST)) throw new IOException("bad url");
            return i;
        } finally { h.disconnect(); }
    }
    static File download(Context c, Info i) throws Exception {
        File dir = new File(c.getCacheDir(), "updates"); dir.mkdirs();
        File f = new File(dir, "app.apk"); f.delete();
        HttpURLConnection h = (HttpURLConnection) new URL(i.url + "?t=" + System.currentTimeMillis()).openConnection();
        h.setConnectTimeout(15000); h.setReadTimeout(30000); h.setUseCaches(false);
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = h.getInputStream(); OutputStream out = new FileOutputStream(f)) {
            byte[] buf = new byte[16384]; int n;
            while ((n = in.read(buf)) > 0) { out.write(buf, 0, n); md.update(buf, 0, n); }
        } finally { h.disconnect(); }
        StringBuilder s = new StringBuilder(); for (byte x : md.digest()) s.append(String.format("%02x", x));
        if (i.sha.length() == 64 && !i.sha.equals(s.toString())) { f.delete(); throw new IOException("sha"); }
        return f;
    }
}
