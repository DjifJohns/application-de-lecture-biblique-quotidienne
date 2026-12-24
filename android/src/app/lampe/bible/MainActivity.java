package app.lampe.bible;
import android.app.*;import android.content.*;import android.graphics.Color;import android.net.Uri;import android.os.*;import android.view.*;import android.webkit.*;
import java.io.*;import java.util.*;

/** Une seule WebView qui affiche les fichiers embarqués ; toute adresse extérieure s’ouvre dans le navigateur. */
public class MainActivity extends Activity {
  static final String BASE="https://lampe.local/";
  WebView w;
  @Override protected void onCreate(Bundle b){
    super.onCreate(b); Lecture.prepare(getApplicationContext());
    w=new WebView(this); w.setBackgroundColor(0xFF1D3A9E); setContentView(w);
    WebSettings s=w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setAllowFileAccess(false); s.setTextZoom(100);
    w.setWebViewClient(new WebViewClient(){
      @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
        String u=r.getUrl().toString(); if(!u.startsWith(BASE)) return null;
        String p=r.getUrl().getPath().substring(1); if(p.isEmpty()) p="index.html";
        try{ String m=p.endsWith(".html")?"text/html":p.endsWith(".js")?"text/javascript":p.endsWith(".css")?"text/css":p.endsWith(".json")?"application/json":p.endsWith(".woff2")?"font/woff2":"application/octet-stream";
          return new WebResourceResponse(m,"utf-8",getAssets().open("www/"+p));
        }catch(IOException e){ return new WebResourceResponse("text/plain","utf-8",404,"Introuvable",new HashMap<String,String>(),new ByteArrayInputStream(new byte[0])); }
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
        if(r.getUrl().toString().startsWith(BASE)) return false; ouvre(r.getUrl()); return true; }
    });
    w.addJavascriptInterface(new Pont(),"Natif");
    w.loadUrl(BASE+"index.html");
  }
  void ouvre(Uri u){ String s=u.getScheme(); if(!"https".equals(s)) return; try{ startActivity(new Intent(Intent.ACTION_VIEW,u)); }catch(ActivityNotFoundException e){} }
  @Override public void onBackPressed(){
    w.evaluateJavascript("window.retour?window.retour():false",new ValueCallback<String>(){ public void onReceiveValue(String v){ if(!"true".equals(v)) moveTaskToBack(true); }});
  }
  @Override protected void onDestroy(){ w.destroy(); super.onDestroy(); }

  class Pont {
    @JavascriptInterface public void jouer(final String json){ runOnUiThread(new Runnable(){public void run(){
      demandeNotif(); Lecture.file=json; startForegroundService(new Intent(MainActivity.this,Lecture.class).setAction("jouer")); }}); }
    @JavascriptInterface public void commande(String c,int n){ Lecture l=Lecture.moi; if(l!=null) l.commande(c,n); }
    @JavascriptInterface public void vitesse(float v){ Lecture.vitesse=v; }
    @JavascriptInterface public String diagnostic(){ return Lecture.diagnostic(); }
    @JavascriptInterface public String etat(){ return Lecture.etat(MainActivity.this); }
    @JavascriptInterface public void rappel(int h,int m){ Rappel.regle(MainActivity.this,h,m); if(h>=0) runOnUiThread(new Runnable(){public void run(){demandeNotif();}}); }
    @JavascriptInterface public void ecran(final boolean on){ runOnUiThread(new Runnable(){public void run(){ int f=WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON; if(on) getWindow().addFlags(f); else getWindow().clearFlags(f); }}); }
    @JavascriptInterface public void barre(final String c,final boolean clair){ runOnUiThread(new Runnable(){public void run(){
      int k=Color.parseColor(c); getWindow().setStatusBarColor(k); getWindow().setNavigationBarColor(k); w.setBackgroundColor(k);
      getWindow().getDecorView().setSystemUiVisibility(clair?View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR|View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR:0); }}); }
    @JavascriptInterface public void partager(final String t){ runOnUiThread(new Runnable(){public void run(){
      startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,t),"Partager")); }}); }
  }
  void demandeNotif(){ if(Build.VERSION.SDK_INT>=33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0) requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},1); }
}
