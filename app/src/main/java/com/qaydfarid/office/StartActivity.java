package com.qaydfarid.office;
/* أول ما التطبيق يفتح: بيبص على التحديثات (مرة كل ٦ ساعات، وبحد أقصى ثانيتين ونص)، وبعدين يفتح لوحتك. */
import android.app.AlertDialog;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Handler;
import android.os.Looper;
public class StartActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
    private boolean done = false;
    @Override protected boolean shouldLaunchImmediately() {
        SharedPreferences p = getSharedPreferences("upd", MODE_PRIVATE);
        if (System.currentTimeMillis() - p.getLong("last", 0) < 6L * 3600 * 1000) return true;
        p.edit().putLong("last", System.currentTimeMillis()).apply();
        final Handler ui = new Handler(Looper.getMainLooper());
        ui.postDelayed(this::go, 2500);
        new Thread(() -> {
            try {
                final Upd.Info i = Upd.check(2200);
                if (i.v > Upd.mine(this)) ui.post(() -> ask(i)); else ui.post(this::go);
            } catch (Exception e) { ui.post(this::go); }
        }).start();
        return false;
    }
    private void go() { if (done || isFinishing()) return; done = true; launchTwa(); }
    private void ask(Upd.Info i) {
        if (done || isFinishing()) return; done = true;
        new AlertDialog.Builder(this)
            .setTitle("فيه تحديث لتطبيق مكتب قيد فريد")
            .setMessage("النسخة " + i.name + " متاحة" + (i.notes.isEmpty() ? "." : ":\n" + i.notes))
            .setPositiveButton("حدّث دلوقتي", (d, w) -> { startActivity(new Intent(this, UpdateActivity.class)); finish(); })
            .setNegativeButton("بعدين", (d, w) -> launchTwa())
            .setOnCancelListener(d -> launchTwa())
            .show();
    }
}
