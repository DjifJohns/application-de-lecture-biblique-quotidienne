package android.os;
public class Handler{static final java.util.concurrent.ScheduledExecutorService X=java.util.concurrent.Executors.newSingleThreadScheduledExecutor(r->{Thread t=new Thread(r,"ui");t.setDaemon(true);return t;});
public Handler(Looper l){} public boolean post(Runnable r){return postDelayed(r,0);} public boolean postDelayed(Runnable r,long ms){X.schedule(()->{try{r.run();}catch(Throwable e){e.printStackTrace();System.exit(9);}},ms,java.util.concurrent.TimeUnit.MILLISECONDS);return true;}}
