package android.content;
public class Context{public static final int RECEIVER_NOT_EXPORTED=4;public static final String POWER_SERVICE="power",AUDIO_SERVICE="audio";static SharedPreferences P=new SharedPreferences();public static java.io.File RACINE,FICHIERS;
public SharedPreferences getSharedPreferences(String n,int m){return P;}public java.io.File getFilesDir(){return FICHIERS;}public android.content.res.AssetManager getAssets(){return new android.content.res.AssetManager();}
public Object getSystemService(String s){return s.equals("power")?new android.os.PowerManager():new android.media.AudioManager();}@SuppressWarnings("unchecked")public <T> T getSystemService(Class<T> c){return (T)new android.app.NotificationManager();}
public Intent registerReceiver(BroadcastReceiver r,IntentFilter f){return null;}public Intent registerReceiver(BroadcastReceiver r,IntentFilter f,int i){return null;}public void unregisterReceiver(BroadcastReceiver r){}}
