package com.qaydfarid.office;
/* شاشة «تحديث»: بتدوّر على نسخة جديدة، تنزّلها، وتفتح شاشة التثبيت بتاعة أندرويد عشان تتثبت فوق القديمة وبياناتك زي ما هي. */
import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import java.io.File;
public class UpdateActivity extends Activity {
    private TextView msg; private Button btn; private Upd.Info info; private File apk;
    private final Handler ui = new Handler(Looper.getMainLooper());
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        LinearLayout l = new LinearLayout(this); l.setOrientation(LinearLayout.VERTICAL); l.setGravity(Gravity.CENTER);
        l.setPadding(60, 60, 60, 60); l.setBackgroundColor(0xFF0B1020); l.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        TextView t = new TextView(this); t.setText("تحديث تطبيق مكتب قيد فريد"); t.setTextSize(22); t.setTextColor(0xFFF2D48A); t.setGravity(Gravity.CENTER);
        msg = new TextView(this); msg.setTextSize(16); msg.setTextColor(0xFFEEF1FA); msg.setGravity(Gravity.CENTER); msg.setPadding(0, 40, 0, 40);
        btn = new Button(this); btn.setTextSize(17); btn.setVisibility(View.GONE);
        Button back = new Button(this); back.setText("رجوع للوحتك"); back.setOnClickListener(v -> { startActivity(new Intent(this, StartActivity.class).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP)); finish(); });
        l.addView(t); l.addView(msg); l.addView(btn); l.addView(back);
        setContentView(l);
        check();
    }
    @Override protected void onResume() { super.onResume(); if (apk != null && canInstall()) install(); }
    private void check() {
        msg.setText("بيدوّر على نسخة جديدة…"); btn.setVisibility(View.GONE);
        new Thread(() -> {
            try {
                Upd.Info i = Upd.check(10000); int me = Upd.mine(this);
                ui.post(() -> {
                    if (i.v > me) { info = i; msg.setText("فيه نسخة جديدة " + i.name + (i.notes.isEmpty() ? "" : "\n" + i.notes)); btn.setText("نزّل وثبّت التحديث"); btn.setVisibility(View.VISIBLE); btn.setOnClickListener(v -> download()); }
                    else { msg.setText("عندك آخر نسخة ✓"); btn.setText("دوّر تاني"); btn.setVisibility(View.VISIBLE); btn.setOnClickListener(v -> check()); }
                });
            } catch (Exception e) { ui.post(() -> { msg.setText("ما قدرناش نوصل للموقع. اتأكد من النت وجرّب تاني."); btn.setText("جرّب تاني"); btn.setVisibility(View.VISIBLE); btn.setOnClickListener(v -> check()); }); }
        }).start();
    }
    private void download() {
        btn.setEnabled(false); msg.setText("بينزّل التحديث…");
        new Thread(() -> {
            try { File f = Upd.download(this, info); ui.post(() -> { apk = f; btn.setEnabled(true); install(); }); }
            catch (Exception e) { ui.post(() -> { btn.setEnabled(true); msg.setText("التنزيل ما كملش. جرّب تاني."); }); }
        }).start();
    }
    private boolean canInstall() { return Build.VERSION.SDK_INT < 26 || getPackageManager().canRequestPackageInstalls(); }
    private void install() {
        if (!canInstall()) {
            msg.setText("أندرويد محتاج تسمح للتطبيق ده يثبّت تحديثاته مرة واحدة بس. فعّل «السماح من هذا المصدر» وارجع هنا.");
            startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
            return;
        }
        msg.setText("دوس «تحديث» في شاشة أندرويد اللي هتظهر.");
        btn.setText("افتح شاشة التثبيت تاني"); btn.setOnClickListener(v -> install());
        Uri u = androidx.core.content.FileProvider.getUriForFile(this, getString(R.string.providerAuthority), apk);
        Intent i = new Intent(Intent.ACTION_VIEW).setDataAndType(u, "application/vnd.android.package-archive").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(i);
    }
}
