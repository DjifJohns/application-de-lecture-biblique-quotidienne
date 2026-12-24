package android.speech.tts;
public class TextToSpeech{public static final int SUCCESS=0,QUEUE_FLUSH=0;public static int LANGUE=1;public static volatile int dits;public interface OnInitListener{void onInit(int i);}UtteranceProgressListener l;
public TextToSpeech(android.content.Context c,OnInitListener o){o.onInit(0);}public int setLanguage(java.util.Locale x){return LANGUE;}public int setAudioAttributes(android.media.AudioAttributes a){return 0;}public int setOnUtteranceProgressListener(UtteranceProgressListener u){l=u;return 0;}public int setSpeechRate(float f){return 0;}public int stop(){return 0;}public void shutdown(){}
public int speak(CharSequence s,int q,Object p,String u){dits++;new Thread(()->{try{Thread.sleep(40);}catch(InterruptedException e){}l.onDone(u);}).start();return 0;}}
