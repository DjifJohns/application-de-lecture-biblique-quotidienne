package android.media;
public class AudioTrack{public static final int MODE_STREAM=1;public static volatile long ecrits;public static volatile boolean PANNE;static final int VITE=4;int cap,joue=2;double plein;long t=System.nanoTime();boolean libre;
public static int getMinBufferSize(int a,int b,int c){return 7072;}
void avance(){long n=System.nanoTime();if(joue==3)plein=Math.max(0,plein-(n-t)/1e9*44100*VITE);t=n;}
void etat(){if(libre)throw new IllegalStateException("liberee");}
public synchronized void play(){etat();avance();joue=3;}public synchronized void pause(){etat();avance();joue=2;}public synchronized void flush(){etat();plein=0;}public synchronized void stop(){etat();avance();joue=1;}public synchronized void release(){libre=true;}
/** Bloquant comme Android ; rend la main si la piste est en pause. */
public int write(short[] p,int o,int n){int f=0;while(f<n){synchronized(this){etat();avance();int k=(int)Math.min(n-f,cap-plein);if(k>0){plein+=k;f+=k;ecrits+=k;}if(joue!=3&&f<n)return f;}if(f<n)try{Thread.sleep(3);}catch(InterruptedException e){return f;}}return f;}
public static class Builder{int b;public Builder setAudioAttributes(AudioAttributes a){return this;}public Builder setAudioFormat(AudioFormat f){return this;}public Builder setBufferSizeInBytes(int i){b=i;return this;}public Builder setTransferMode(int i){return this;}
/** Même contrôle que audioBuffSizeCheck() dans AOSP : 2 octets par trame en PCM 16 bits mono. */
public AudioTrack build(){if(b%2!=0||b<1)throw new IllegalArgumentException("Invalid audio buffer size.");if(PANNE)throw new UnsupportedOperationException("Cannot create AudioTrack");AudioTrack t=new AudioTrack();t.cap=b/2;return t;}}}
