package android.os;
public class PowerManager{public static final int PARTIAL_WAKE_LOCK=1;public WakeLock newWakeLock(int a,String b){return new WakeLock();}public class WakeLock{boolean h;public void setReferenceCounted(boolean b){}public void acquire(long l){h=true;}public void release(){h=false;}public boolean isHeld(){return h;}}}
