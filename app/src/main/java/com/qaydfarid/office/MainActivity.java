package com.qaydfarid.office;
/* تطبيق «مكتب قيد فريد»: بيفتح لوحتك جوه التطبيق نفسه من غير أي متصفح، وبيوصلك إشعارات شركاتك، وبيحدّث نفسه.
   إبداع – المحاسب محمود متولي · 0539336110 */
import android.Manifest;
import androidx.fragment.app.FragmentActivity;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import android.webkit.WebResourceError;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import org.json.JSONObject;
public class MainActivity extends FragmentActivity {
    static final String HOME = "https://mahmoud-metwally-accountant.github.io/qf/me/";
    /* لو النت فاصل وإحنا بنفتح أول مرة */
    static final String OFFLINE = "<!doctype html><html dir=rtl><meta name=viewport content='width=device-width,initial-scale=1'><body style='margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#0b1020;color:#eef1fa;font:16px/1.8 system-ui,sans-serif;text-align:center;padding:24px;box-sizing:border-box'>"
        + "<div><div style='font-size:52px'>📡</div><b style='font-size:20px'>مفيش اتصال بالنت</b><br>مكتبك محتاج نت عشان يجيب آخر الأرقام.<br>"
        + "<button onclick=\"location.href='" + HOME + "'\" style='margin-top:18px;border:0;border-radius:14px;padding:13px 28px;font:700 16px system-ui,sans-serif;background:linear-gradient(160deg,#a78bfa,#7c3aed);color:#fff'>حاول تاني</button></div>"
        + "<script>addEventListener('online',function(){location.href='" + HOME + "'})</script></body></html>";
    private WebView w;
    private ValueCallback<Uri[]> fileCb;
    private final Handler ui = new Handler(Looper.getMainLooper());

    static boolean inside(Uri u) {
        String h = u.getHost() == null ? "" : u.getHost();
        return "https".equals(u.getScheme()) && (h.equals("mahmoud-metwally-accountant.github.io") || h.equals("script.google.com")
            || h.endsWith(".googleusercontent.com") || h.equals("docs.google.com") || h.equals("drive.google.com") || h.equals("accounts.google.com"));
    }
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        w = new WebView(this);
        w.setBackgroundColor(0xFF0B1020);
        setContentView(w);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setDatabaseEnabled(true);
        s.setLoadWithOverviewMode(true); s.setUseWideViewPort(true); s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportMultipleWindows(true); s.setJavaScriptCanOpenWindowsAutomatically(true);
        s.setUserAgentString(s.getUserAgentString() + " QaydFaridOffice/" + Upd.mine(this));
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(w, true);
        w.addJavascriptInterface(new Bridge(), "QFApp");
        w.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (!r.isForMainFrame()) return false;
                return route(r.getUrl());
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) v.loadDataWithBaseURL(HOME, OFFLINE, "text/html", "utf-8", null);
            }
        });
        w.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                try { startActivityForResult(p.createIntent(), 7); } catch (Exception e) { fileCb = null; return false; }
                return true;
            }
            @Override public boolean onCreateWindow(WebView v, boolean dialog, boolean user, android.os.Message msg) {
                WebView t = new WebView(MainActivity.this);
                t.setWebViewClient(new WebViewClient() {
                    @Override public boolean shouldOverrideUrlLoading(WebView vv, WebResourceRequest r) {
                        Uri u = r.getUrl();
                        if (inside(u)) w.loadUrl(u.toString()); else route(u);
                        vv.destroy(); return true;
                    }
                });
                ((WebView.WebViewTransport) msg.obj).setWebView(t); msg.sendToTarget();
                return true;
            }
        });
        w.setDownloadListener((url, ua, cd, mime, len) -> open(Uri.parse(url)));
        load(getIntent());
        ui.postDelayed(this::autoUpdate, 4000);
    }
    private void load(Intent i) {
        boolean notes = i != null && i.getBooleanExtra("notes", false);
        Uri d = i == null ? null : i.getData();
        if (!notes && d != null && inside(d)) { w.loadUrl(d.toString()); return; }
        String go = i == null ? null : i.getStringExtra("go");
        if (go != null && go.matches("[a-z]{2,10}")) { w.loadUrl(HOME + "?go=" + go); return; }
        w.loadUrl(HOME + (notes ? "?n=1" : ""));
    }
    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); setIntent(i); if (i.getBooleanExtra("notes", false) || (i.getData() != null && inside(i.getData()))) load(i); }
    @Override protected void onResume() { super.onResume(); Poll.now(this); }
    private boolean route(Uri u) {
        if (inside(u)) return false;
        open(u); return true;
    }
    private void open(Uri u) {
        try {
            Intent i = "intent".equals(u.getScheme()) ? Intent.parseUri(u.toString(), Intent.URI_INTENT_SCHEME) : new Intent(Intent.ACTION_VIEW, u);
            i.addCategory(Intent.CATEGORY_BROWSABLE); i.setComponent(null); i.setSelector(null);
            startActivity(i);
        } catch (ActivityNotFoundException | java.net.URISyntaxException e) { }
    }
    @Override protected void onActivityResult(int req, int res, Intent data) {
        if (req == 7 && fileCb != null) { fileCb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data)); fileCb = null; return; }
        super.onActivityResult(req, res, data);
    }
    @Override public void onBackPressed() { if (w.canGoBack()) w.goBack(); else super.onBackPressed(); }
    @Override public void onRequestPermissionsResult(int req, String[] p, int[] r) {
        if (req == 9) js("perm", r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED ? "granted" : "denied");
    }
    /* الدخول بالبصمة أو الوش أو رمز قفل الموبايل */
    static int auths() { return Build.VERSION.SDK_INT >= 30 ? (BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.DEVICE_CREDENTIAL) : BiometricManager.Authenticators.BIOMETRIC_WEAK; }
    private void askBio() {
        try {
            BiometricPrompt.PromptInfo.Builder b = new BiometricPrompt.PromptInfo.Builder().setTitle("افتح مكتبك").setSubtitle("بالبصمة أو بوشك").setAllowedAuthenticators(auths());
            if (Build.VERSION.SDK_INT < 30) b.setNegativeButtonText("إلغاء");
            new BiometricPrompt(this, ContextCompat.getMainExecutor(this), new BiometricPrompt.AuthenticationCallback() {
                @Override public void onAuthenticationSucceeded(BiometricPrompt.AuthenticationResult r) { js("bio", "ok"); }
                @Override public void onAuthenticationError(int c, CharSequence s) { js("bio", "no"); }
            }).authenticate(b.build());
        } catch (Exception e) { js("bio", "no"); }
    }
    private void js(String k, String v) { w.evaluateJavascript("window.qfNative&&qfNative(" + JSONObject.quote(k) + "," + JSONObject.quote(v) + ")", null); }
    boolean notifOk() { return Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED; }

    /* التحديث: مرة كل ٦ ساعات وإنت فاتح التطبيق */
    private void autoUpdate() {
        SharedPreferences p = getSharedPreferences("upd", MODE_PRIVATE);
        if (System.currentTimeMillis() - p.getLong("last", 0) < 6L * 3600 * 1000) return;
        new Thread(() -> {
            try {
                Upd.Info i = Upd.check(8000);
                p.edit().putLong("last", System.currentTimeMillis()).apply();
                if (i.v > Upd.mine(this)) ui.post(() -> {
                    if (isFinishing()) return;
                    new AlertDialog.Builder(this).setTitle("فيه تحديث لتطبيق مكتب قيد فريد")
                        .setMessage("النسخة " + i.name + " متاحة" + (i.notes.isEmpty() ? "." : ":\n" + i.notes))
                        .setPositiveButton("حدّث دلوقتي", (d, x) -> startActivity(new Intent(this, UpdateActivity.class)))
                        .setNegativeButton("بعدين", null).show();
                });
            } catch (Exception e) { }
        }).start();
    }

    /* الحاجات اللي صفحة لوحتي تقدر تطلبها من التطبيق */
    class Bridge {
        @JavascriptInterface public String info() {
            try { return new JSONObject().put("v", Upd.mine(MainActivity.this)).put("push", Poll.token(MainActivity.this).length() == 64).put("perm", notifOk() ? "granted" : "default").toString(); }
            catch (Exception e) { return "{}"; }
        }
        @JavascriptInterface public void update() { ui.post(() -> startActivity(new Intent(MainActivity.this, UpdateActivity.class))); }
        @JavascriptInterface public void enablePush() {
            ui.post(() -> {
                if (notifOk()) js("perm", "granted");
                else requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 9);
            });
        }
        @JavascriptInterface public String bioCan() { if (Build.VERSION.SDK_INT < 28) return "0"; return BiometricManager.from(MainActivity.this).canAuthenticate(auths()) == BiometricManager.BIOMETRIC_SUCCESS ? "1" : "0"; }
        @JavascriptInterface public void bio() { ui.post(MainActivity.this::askBio); }
        @JavascriptInterface public void setToken(String t, String u) {
            if (t == null || !t.matches("[a-f0-9]{64}") || u == null || !u.matches("https://script\\.google\\.com/macros/s/[A-Za-z0-9_-]{20,}/exec")) return;
            Poll.save(MainActivity.this, t, u);
            Poll.notify(MainActivity.this, "قيد فريد – مكتبك", "الإشعارات اشتغلت على التطبيق. هيوصلك هنا أي دخول أو حركة أو طلب دعم في شركاتك.", 1);
        }
    }
}
