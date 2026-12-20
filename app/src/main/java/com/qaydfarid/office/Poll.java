package com.qaydfarid.office;
/* الإشعارات: التطبيق بيسأل لوحتك كل ربع ساعة برمز الجهاز السري، ويطلّع الإشعارات الجديدة على الموبايل */
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.work.*;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.TimeUnit;
import org.json.JSONArray;
import org.json.JSONObject;
public class Poll extends Worker {
    public Poll(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }
    static String token(Context c) { return c.getSharedPreferences("push", Context.MODE_PRIVATE).getString("t", ""); }
    static void save(Context c, String t, String u) {
        c.getSharedPreferences("push", Context.MODE_PRIVATE).edit().putString("t", t).putString("u", u).apply();
        schedule(c); now(c);
    }
    static void schedule(Context c) {
        Constraints k = new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build();
        WorkManager.getInstance(c).enqueueUniquePeriodicWork("qf-poll", ExistingPeriodicWorkPolicy.KEEP,
            new PeriodicWorkRequest.Builder(Poll.class, 15, TimeUnit.MINUTES).setConstraints(k).build());
    }
    static void now(Context c) {
        if (token(c).length() != 64) return;
        schedule(c);
        Constraints k = new Constraints.Builder().setRequiredNetworkType(NetworkType.CONNECTED).build();
        WorkManager.getInstance(c).enqueueUniqueWork("qf-now", ExistingWorkPolicy.REPLACE, new OneTimeWorkRequest.Builder(Poll.class).setConstraints(k).build());
    }
    @NonNull @Override public Result doWork() {
        Context c = getApplicationContext();
        String t = token(c), u = c.getSharedPreferences("push", Context.MODE_PRIVATE).getString("u", "");
        if (t.length() != 64 || u.isEmpty()) return Result.success();
        try {
            HttpURLConnection h = (HttpURLConnection) new URL(u + "?ntf=" + t).openConnection();
            h.setInstanceFollowRedirects(true); h.setConnectTimeout(20000); h.setReadTimeout(30000);
            ByteArrayOutputStream b = new ByteArrayOutputStream();
            try (InputStream in = h.getInputStream()) { byte[] buf = new byte[4096]; int n; while ((n = in.read(buf)) > 0) b.write(buf, 0, n); }
            finally { h.disconnect(); }
            JSONObject j = new JSONObject(b.toString("UTF-8"));
            if (j.optInt("gone") == 1) { c.getSharedPreferences("push", Context.MODE_PRIVATE).edit().clear().apply(); return Result.success(); }
            JSONArray L = j.optJSONArray("list");
            if (L != null) for (int i = 0; i < L.length() && i < 10; i++) {
                JSONObject o = L.getJSONObject(i);
                notify(c, o.optString("t", "قيد فريد"), o.optString("b", ""), (int) (System.currentTimeMillis() % 100000) + i, j.optInt("n", 0));
            }
            return Result.success();
        } catch (Exception e) { return Result.retry(); }
    }
    static void notify(Context c, String title, String body, int id) { notify(c, title, body, id, 0); }
    static void notify(Context c, String title, String body, int id, int num) {
        NotificationManager m = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && m.getNotificationChannel("qf") == null)
            m.createNotificationChannel(new NotificationChannel("qf", "حركة الشركات", NotificationManager.IMPORTANCE_HIGH));
        Intent i = new Intent(c, MainActivity.class).putExtra("notes", true).putExtra("go", title.startsWith("دعم فني") ? "sup" : "notes").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, id, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        NotificationCompat.Builder n = new NotificationCompat.Builder(c, "qf").setSmallIcon(R.drawable.ic_stat).setColor(0xFF7B5CE0)
            .setContentTitle(title).setContentText(body).setStyle(new NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH).setAutoCancel(true).setContentIntent(pi).setNumber(Math.max(num, 0));
        try { NotificationManagerCompat.from(c).notify(id, n.build()); } catch (SecurityException e) { }
    }
}
