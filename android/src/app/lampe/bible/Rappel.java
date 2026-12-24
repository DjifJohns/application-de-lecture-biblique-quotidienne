package app.lampe.bible;
import android.app.*;import android.content.*;import java.util.*;

/** Rappel quotidien ; se reprogramme après chaque envoi et au redémarrage du téléphone. */
public class Rappel extends BroadcastReceiver {
  static final String[] TXT={"Ta lecture du jour t’attend.","Quelques minutes avec la Parole aujourd’hui ?","Reprends ton chemin là où tu t’es arrêté."};
  @Override public void onReceive(Context c,Intent i){
    SharedPreferences p=c.getSharedPreferences("rappel",0); int h=p.getInt("h",-1),m=p.getInt("m",0);
    if(h<0) return;
    if("rappel".equals(i.getAction())){
      NotificationManager n=c.getSystemService(NotificationManager.class);
      n.createNotificationChannel(new NotificationChannel("rappel","Rappel quotidien",NotificationManager.IMPORTANCE_DEFAULT));
      PendingIntent pi=PendingIntent.getActivity(c,0,new Intent(c,MainActivity.class),PendingIntent.FLAG_IMMUTABLE);
      n.notify(2,new Notification.Builder(c,"rappel").setSmallIcon(R.drawable.notif).setColor(0xFF1D3A9E).setContentTitle("Lampe").setContentText(TXT[Calendar.getInstance().get(Calendar.DAY_OF_YEAR)%TXT.length]).setContentIntent(pi).setAutoCancel(true).build());
    }
    programme(c,h,m);
  }
  static void regle(Context c,int h,int m){ c.getSharedPreferences("rappel",0).edit().putInt("h",h).putInt("m",m).apply();
    if(h<0) c.getSystemService(AlarmManager.class).cancel(pi(c)); else programme(c,h,m); }
  static PendingIntent pi(Context c){ return PendingIntent.getBroadcast(c,3,new Intent(c,Rappel.class).setAction("rappel"),PendingIntent.FLAG_IMMUTABLE); }
  static void programme(Context c,int h,int m){ Calendar k=Calendar.getInstance(); k.set(Calendar.HOUR_OF_DAY,h);k.set(Calendar.MINUTE,m);k.set(Calendar.SECOND,0);
    if(k.getTimeInMillis()<=System.currentTimeMillis()+30000) k.add(Calendar.DATE,1);
    c.getSystemService(AlarmManager.class).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,k.getTimeInMillis(),pi(c)); }
}
