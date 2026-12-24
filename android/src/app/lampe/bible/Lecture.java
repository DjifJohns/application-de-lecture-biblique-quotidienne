package app.lampe.bible;
import android.app.*;import android.content.*;import android.content.pm.ServiceInfo;import android.content.res.AssetManager;import android.media.*;import android.media.session.*;import android.os.*;import android.speech.tts.*;
import com.k2fsa.sherpa.onnx.*;
import java.io.*;import java.util.*;import java.util.concurrent.*;
import org.json.*;

/** Lit une file de versets à voix haute, écran éteint compris.
 *  Voix « lampe » : modèle embarqué (sherpa-onnx). Voix « tel » : synthèse vocale d'Android, aussi utilisée en secours. */
public class Lecture extends Service implements AudioManager.OnAudioFocusChangeListener {
  static volatile Lecture moi; static volatile String file; static volatile float vitesse=1f;
  static volatile String statut="arret",jeton="",erreur="",journal="aucune"; static volatile long msCharge=-1,msSon=-1,debut; static volatile int idx=0,total=0;
  static final int SR=44100; static final String VERSION="1.4";
  static final Object VERROU=new Object(); static OfflineTts tts;
  /** Étapes de calcul par phrase (qualité) ; voix : numéro dans le modèle. */
  static final int ETAPES=8; static volatile int voix=6;
  final List<String> lignes=new ArrayList<String>(), titres=new ArrayList<String>(); final List<Integer> pauses=new ArrayList<Integer>();
  volatile int session=0; volatile boolean enPause=false; volatile AudioTrack piste; boolean voixTel=false, repriseFocus=false;
  TextToSpeech tel; volatile boolean telPret=false;
  PowerManager.WakeLock wl; MediaSession ms; AudioFocusRequest focus; Handler ui=new Handler(Looper.getMainLooper());
  final BroadcastReceiver casque=new BroadcastReceiver(){ public void onReceive(Context c,Intent i){ pause(); }};

  static String etat(Context c){
    try{ JSONObject o=new JSONObject();
      if(moi==null && !"fini".equals(statut)){ SharedPreferences p=c.getSharedPreferences("lecture",0);
        return o.put("e",p.getBoolean("fini",false)?"fini":"arret").put("i",p.getInt("i",0)).put("j",p.getString("j","")).put("err",erreur).toString(); }
      return o.put("e",statut).put("i",idx).put("n",total).put("j",jeton).put("err",erreur).toString();
    }catch(JSONException e){ return "{}"; }
  }
  static String diagnostic(){ return "Lampe "+VERSION+", "+Build.MANUFACTURER+" "+Build.MODEL+", Android "+Build.VERSION.RELEASE+"\nVoix de Lampe : "+(tts!=null?"prête en "+msCharge+" ms":"non chargée")+"\nPremier son : "+(msSon<0?"pas encore":"après "+msSon+" ms")+"\nDernière panne : "+journal; }
  void sauve(boolean fini){ getSharedPreferences("lecture",0).edit().putInt("i",idx).putString("j",jeton).putBoolean("fini",fini).apply(); }

  @Override public IBinder onBind(Intent i){ return null; }
  @Override public void onCreate(){ super.onCreate(); moi=this;
    getSystemService(NotificationManager.class).createNotificationChannel(new NotificationChannel("lecture","Lecture à voix haute",NotificationManager.IMPORTANCE_LOW));
    wl=((PowerManager)getSystemService(POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK,"lampe:lecture"); wl.setReferenceCounted(false);
    ms=new MediaSession(this,"Lampe"); ms.setCallback(new MediaSession.Callback(){
      public void onPlay(){reprend();} public void onPause(){pause();} public void onStop(){arrete();}
      public void onSkipToNext(){va(idx+1);} public void onSkipToPrevious(){va(idx-1);} });
    IntentFilter f=new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY);
    if(Build.VERSION.SDK_INT>=33) registerReceiver(casque,f,Context.RECEIVER_NOT_EXPORTED); else registerReceiver(casque,f);
  }
  @Override public int onStartCommand(Intent in,int fl,int id){
    String a=in==null?null:in.getAction();
    if("jouer".equals(a)){
      try{ JSONObject o=new JSONObject(file); JSONArray l=o.getJSONArray("l"); session++;
        lignes.clear();titres.clear();pauses.clear();
        for(int k=0;k<l.length();k++){ JSONArray x=l.getJSONArray(k); lignes.add(x.getString(0));titres.add(x.getString(1));pauses.add(x.getInt(2)); }
        jeton=o.getString("j"); voixTel="tel".equals(o.optString("voix")); voix=numero(o.optString("voix")); vitesse=(float)o.optDouble("v",1); total=lignes.size(); idx=o.optInt("i",0); erreur="";
      }catch(Exception e){ erreur="File illisible"; notif(); arrete(); return START_NOT_STICKY; }
      statut="prep"; notif(); demarre(idx);
    } else { notif(); if("pp".equals(a)){ if(enPause) reprend(); else pause(); } else if("av".equals(a)) va(idx+1); else if("ar".equals(a)) va(idx-1); else arrete(); }
    return START_NOT_STICKY;
  }
  void commande(final String c,final int n){ ui.post(new Runnable(){public void run(){
    if("pause".equals(c)) pause(); else if("reprend".equals(c)) reprend(); else if("va".equals(c)) va(n); else arrete(); }}); }

  void demarre(final int de){
    final int s=++session; enPause=false; statut="prep"; idx=de; ms.setActive(true); wl.acquire(6*3600*1000L);
    AudioManager am=(AudioManager)getSystemService(AUDIO_SERVICE);
    if(focus==null) focus=new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN).setAudioAttributes(attrs()).setOnAudioFocusChangeListener(this).build();
    am.requestAudioFocus(focus);
    couper(); if(tel!=null) tel.stop(); debut=System.nanoTime(); surveille(s);
    if(voixTel){ parleTel(s); return; }
    final BlockingQueue<Object[]> q=new ArrayBlockingQueue<Object[]>(4);
    new Thread("synthese"){ public void run(){ produit(s,de,q); }}.start();
    new Thread("audio"){ public void run(){ joue(s,q); }}.start();
  }
  static AudioAttributes attrs(){ return new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build(); }

  /** Coupe un long texte aux points et points-virgules. Morceaux courts au début (le son part vite), longs ensuite (l'intonation est plus naturelle). */
  static List<String> morceaux(String t,int min){ List<String> r=new ArrayList<String>(); StringBuilder b=new StringBuilder();
    for(String p:t.split("(?<=[.!?;])\\s+")){ if(b.length()>0) b.append(' '); b.append(p); if(b.length()>min){ r.add(b.toString()); b.setLength(0);} }
    if(b.length()>0) r.add(b.toString()); return r; }

  void produit(final int s,int de,BlockingQueue<Object[]> q){
    try{ synchronized(VERROU){ if(tts==null) tts=charge(this); }
      for(int i=de;i<total&&s==session;i++){ List<String> m=morceaux(lignes.get(i),i==de?45:160);
        for(int k=0;k<m.size()&&s==session;k++){ float[] x; synchronized(VERROU){ if(s!=session) return; x=dit(tts,m.get(k)); }
          int sil=(int)(SR*(k==m.size()-1?pauses.get(i):180)/1000f); short[] pcm=new short[x.length+sil];
          for(int j=0;j<x.length;j++) pcm[j]=(short)Math.max(-32767,Math.min(32767,x[j]*38000));
          while(s==session&&!q.offer(new Object[]{i,pcm},200,TimeUnit.MILLISECONDS)){} } }
      while(s==session&&!q.offer(new Object[]{-1,null},200,TimeUnit.MILLISECONDS)){}
    }catch(Throwable e){ secours(s,"Voix de Lampe : "+e); }
  }
  /** "h1" à "h5" : les cinq voix d'homme (numéros 5 à 9 du modèle). Sans choix : la voix grave, h2. */
  static int numero(String v){ return v.length()==2&&v.charAt(0)=='h'&&v.charAt(1)>='1'&&v.charAt(1)<='5'?v.charAt(1)-'1'+5:6; }
  static float[] dit(OfflineTts t,String x){ if(!x.matches("(?s).*[\\p{L}\\p{N}].*")) return new float[0]; GenerationConfig g=new GenerationConfig(); g.setSid(voix); g.setSpeed(vitesse); g.setNumSteps(ETAPES); g.setExtra(Collections.singletonMap("lang","fr"));
    float[] r=t.generateWithConfig(x,g).getSamples(); if(r==null||r.length==0) throw new IllegalStateException("phrase muette"); return r; }
  /** En cas de panne, passe à la voix du téléphone ; si elle échoue aussi, s'arrête avec un message. */
  void secours(final int s,final String cause){ ui.post(new Runnable(){public void run(){ if(s!=session) return; journal=cause;
    if(!voixTel){ erreur="La voix de Lampe n’a pas démarré, la voix du téléphone prend le relais. ("+cause+")"; voixTel=true; demarre(idx); }
    else { erreur="Aucune voix n’a pu démarrer. ("+cause+")"; arrete(); } }}); }
  void surveille(final int s){ ui.postDelayed(new Runnable(){public void run(){ if(s==session&&"prep".equals(statut)) secours(s,"aucun son après 15 secondes"); }},15000); }

  /** Appelé à l'ouverture de l'application : la voix est déjà en mémoire quand on touche « Écouter ». */
  static void prepare(final Context c){ if(tts!=null) return; new Thread("preparation"){ public void run(){
    try{ synchronized(VERROU){ if(tts==null) tts=charge(c); } }catch(Throwable e){ journal="Préparation : "+e; } }}.start(); }
  static OfflineTts charge(Context c) throws IOException { long t0=System.nanoTime(); File d=new File(c.getFilesDir(),"moteur2"); File ok=new File(d,"ok"); if(!ok.exists()){ vide(new File(c.getFilesDir(),"moteur1")); copie(c.getAssets(),"moteur",d); new FileOutputStream(ok).close(); }
    String b=d.getPath()+"/";
    OfflineTtsSupertonicModelConfig v=OfflineTtsSupertonicModelConfig.builder().setDurationPredictor(b+"duration_predictor.int8.onnx").setTextEncoder(b+"text_encoder.int8.onnx").setVectorEstimator(b+"vector_estimator.int8.onnx")
      .setVocoder(b+"vocoder.int8.onnx").setTtsJson(b+"tts.json").setUnicodeIndexer(b+"unicode_indexer.bin").setVoiceStyle(b+"voice.bin").build();
    OfflineTts x=new OfflineTts(OfflineTtsConfig.builder().setModel(OfflineTtsModelConfig.builder().setSupertonic(v).setNumThreads(4).setDebug(false).build()).build());
    dit(x,"Bonjour."); msCharge=(System.nanoTime()-t0)/1000000; return x; }
  /** Retire la voix des versions 1.0 à 1.3, devenue inutile. */
  static void vide(File f){ File[] l=f.listFiles(); if(l!=null) for(File x:l) vide(x); f.delete(); }
  static void copie(AssetManager m,String a,File d) throws IOException { String[] l=m.list(a);
    if(l!=null&&l.length>0){ d.mkdirs(); for(String x:l) copie(m,a+"/"+x,new File(d,x)); return; }
    InputStream i=m.open(a); FileOutputStream o=new FileOutputStream(d); byte[] b=new byte[65536]; int n; while((n=i.read(b))>0) o.write(b,0,n); i.close(); o.close(); }

  /** Environ une demi-seconde de son. Android refuse un nombre impair d'octets en PCM 16 bits. */
  static int tampon(int min){ int o=Math.max(min,SR); return o+(o&1); }

  void joue(final int s,BlockingQueue<Object[]> q){
    AudioTrack t=null;
    try{ int min=AudioTrack.getMinBufferSize(SR,AudioFormat.CHANNEL_OUT_MONO,AudioFormat.ENCODING_PCM_16BIT);
      int octets=tampon(min);
      t=new AudioTrack.Builder().setAudioAttributes(attrs()).setAudioFormat(new AudioFormat.Builder().setSampleRate(SR).setEncoding(AudioFormat.ENCODING_PCM_16BIT).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build()).setBufferSizeInBytes(octets).setTransferMode(AudioTrack.MODE_STREAM).build();
      piste=t; if(!enPause) t.play();
      while(s==session){ Object[] x=q.poll(200,TimeUnit.MILLISECONDS); if(x==null) continue;
        int i=(Integer)x[0]; if(i<0){ t.stop(); Thread.sleep(400); if(s==session) fini(s); return; }
        boolean neuf=i!=idx||"prep".equals(statut); idx=i; if(!enPause){ if("prep".equals(statut)) msSon=(System.nanoTime()-debut)/1000000; statut="lecture"; } if(neuf){ sauve(false); majNotif(); }
        short[] p=(short[])x[1]; int o=0;
        while(o<p.length&&s==session){ if(enPause){ Thread.sleep(60); continue; } int n=t.write(p,o,Math.min(2048,p.length-o)); if(n<0) break; o+=n; if(n==0) Thread.sleep(20); } }
    }catch(Throwable e){ secours(s,"Sortie audio : "+e); }
    finally{ if(piste==t) piste=null; if(t!=null){ try{ t.pause(); t.flush(); }catch(IllegalStateException e){} t.release(); } }
  }
  void couper(){ AudioTrack t=piste; if(t!=null) try{ t.pause(); }catch(IllegalStateException e){} }

  void parleTel(final int s){
    if(tel==null){ tel=new TextToSpeech(this,new TextToSpeech.OnInitListener(){ public void onInit(final int r){ ui.post(new Runnable(){public void run(){
        int l=r==TextToSpeech.SUCCESS?tel.setLanguage(Locale.FRANCE):-2;
        if(l<0){ secours(session,"pas de voix française sur ce téléphone"); return; }
        tel.setAudioAttributes(attrs());
        tel.setOnUtteranceProgressListener(new UtteranceProgressListener(){ public void onStart(String u){} public void onError(String u){ suite(u); } public void onDone(String u){ suite(u); }
          void suite(final String u){ ui.post(new Runnable(){public void run(){ if(u.equals(session+":"+idx)&&!enPause){ if(idx+1>=total) fini(session); else { idx++; dis(session); } } }}); } });
        telPret=true; dis(session); }}); }}); }
    else if(telPret) dis(s);
  }
  void dis(int s){ if(s!=session||enPause) return; statut="lecture"; sauve(false); majNotif(); tel.setSpeechRate(vitesse); tel.speak(lignes.get(idx),TextToSpeech.QUEUE_FLUSH,null,s+":"+idx); }

  void pause(){ if(enPause||total==0) return; enPause=true; statut="pause"; couper(); if(tel!=null&&voixTel) tel.stop(); if(wl.isHeld()) wl.release(); sauve(false); majNotif(); }
  void reprend(){ if(!enPause) return; enPause=false; statut="lecture"; wl.acquire(6*3600*1000L);
    ((AudioManager)getSystemService(AUDIO_SERVICE)).requestAudioFocus(focus);
    if(voixTel) dis(session); else { AudioTrack t=piste; if(t!=null) try{ t.play(); }catch(IllegalStateException e){ demarre(idx); } else demarre(idx); } majNotif(); }
  void va(int n){ if(total==0) return; demarre(Math.max(0,Math.min(total-1,n))); majNotif(); }
  void fini(int s){ if(s!=session) return; ui.post(new Runnable(){public void run(){ idx=total; statut="fini"; sauve(true); ferme(); }}); }
  void arrete(){ statut="arret"; sauve(false); ferme(); }
  void ferme(){ session++; couper(); if(tel!=null) tel.stop(); if(focus!=null) ((AudioManager)getSystemService(AUDIO_SERVICE)).abandonAudioFocusRequest(focus); stopForeground(true); stopSelf(); }
  @Override public void onAudioFocusChange(int c){ if(c==AudioManager.AUDIOFOCUS_GAIN){ if(repriseFocus){ repriseFocus=false; reprend(); } }
    else if(c==AudioManager.AUDIOFOCUS_LOSS){ repriseFocus=false; pause(); } else if(c==AudioManager.AUDIOFOCUS_LOSS_TRANSIENT&&!enPause){ repriseFocus=true; pause(); } }
  @Override public void onDestroy(){ session++; if(wl.isHeld()) wl.release(); unregisterReceiver(casque); ms.release(); if(tel!=null) tel.shutdown(); moi=null; super.onDestroy(); }

  PendingIntent act(String a,int n){ return PendingIntent.getService(this,n,new Intent(this,Lecture.class).setAction(a),PendingIntent.FLAG_IMMUTABLE); }
  Notification.Action bouton(int ic,String t,String a,int n){ return new Notification.Action.Builder(android.graphics.drawable.Icon.createWithResource(this,ic),t,act(a,n)).build(); }
  Notification fait(){ String t=idx<titres.size()?titres.get(idx):"Lampe";
    ms.setMetadata(new MediaMetadata.Builder().putString(MediaMetadata.METADATA_KEY_TITLE,t).putString(MediaMetadata.METADATA_KEY_ARTIST,"Lampe · Bible Segond 1910").build());
    ms.setPlaybackState(new PlaybackState.Builder().setActions(PlaybackState.ACTION_PLAY|PlaybackState.ACTION_PAUSE|PlaybackState.ACTION_PLAY_PAUSE|PlaybackState.ACTION_SKIP_TO_NEXT|PlaybackState.ACTION_SKIP_TO_PREVIOUS|PlaybackState.ACTION_STOP).setState(enPause?PlaybackState.STATE_PAUSED:PlaybackState.STATE_PLAYING,PlaybackState.PLAYBACK_POSITION_UNKNOWN,1).build());
    return new Notification.Builder(this,"lecture").setSmallIcon(R.drawable.notif).setColor(0xFF1D3A9E).setContentTitle(t).setContentText("Bible Segond 1910").setOngoing(!enPause).setVisibility(Notification.VISIBILITY_PUBLIC)
      .setContentIntent(PendingIntent.getActivity(this,0,new Intent(this,MainActivity.class),PendingIntent.FLAG_IMMUTABLE)).setDeleteIntent(act("stop",9))
      .addAction(bouton(android.R.drawable.ic_media_previous,"Verset précédent","ar",1)).addAction(enPause?bouton(android.R.drawable.ic_media_play,"Reprendre","pp",2):bouton(android.R.drawable.ic_media_pause,"Pause","pp",2)).addAction(bouton(android.R.drawable.ic_media_next,"Verset suivant","av",3))
      .setStyle(new Notification.MediaStyle().setMediaSession(ms.getSessionToken()).setShowActionsInCompactView(0,1,2)).build(); }
  void notif(){ if(Build.VERSION.SDK_INT>=29) startForeground(1,fait(),ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK); else startForeground(1,fait()); }
  void majNotif(){ ui.post(new Runnable(){public void run(){ if(moi==Lecture.this&&!"fini".equals(statut)&&!"arret".equals(statut)) getSystemService(NotificationManager.class).notify(1,fait()); }}); }
}
