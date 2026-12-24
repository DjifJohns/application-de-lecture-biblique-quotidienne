package app.lampe.bible;
import android.content.*;import android.media.*;import android.os.*;import android.speech.tts.*;import java.io.*;import java.nio.file.*;import java.util.concurrent.*;
public class Simulation{
static Lecture l;static int ko=0;
static void dit(String n,boolean b){System.out.println((b?"ok    ":"ECHEC ")+n);if(!b)ko++;}
static boolean attend(String e,int ms)throws Exception{long f=System.currentTimeMillis()+ms;while(System.currentTimeMillis()<f){if(Lecture.etat(l).contains("\"e\":\""+e+"\""))return true;Thread.sleep(10);}System.out.println("      etat : "+Lecture.etat(l));return false;}
static void ui(Runnable r)throws Exception{Semaphore s=new Semaphore(0);new Handler(null).post(()->{r.run();s.release();});s.acquire();}
static void joue(String j)throws Exception{ui(()->{if(Lecture.moi==null){l=new Lecture();l.onCreate();}Lecture.file="{\"i\":0,\"v\":0.9,\"voix\":\"lampe\",\"j\":\""+j+"\",\"l\":[[\"Genèse, chapitre 1.\",\"Genèse 1\",700],[\"Au commencement, Dieu créa les cieux et la terre.\",\"v1\",320],[\"La terre était informe et vide: il y avait des ténèbres à la surface de l’abîme.\",\"v2\",320]]}";l.onStartCommand(new Intent().setAction("jouer"),0,1);});}
public static void main(String[] a)throws Exception{Context.RACINE=new File(a[0]);Context.FICHIERS=Files.createTempDirectory("lampe").toFile();boolean ancien=a.length>1;
 if(ancien){joue("0");boolean son=attend("lecture",20000);System.out.println(son?"son":"PANNE REPRODUITE : "+Lecture.etat(l));System.exit(0);}
 l=new Lecture();Lecture.prepare(l);long t=System.currentTimeMillis();while(Lecture.tts==null)Thread.sleep(5);System.out.println("      voix chargee en "+(System.currentTimeMillis()-t)+" ms");
 joue("1");dit("le son démarre",attend("lecture",5000));System.out.println("      premier son apres "+Lecture.msSon+" ms");
 ui(()->l.pause());Thread.sleep(150);long e=AudioTrack.ecrits;Thread.sleep(400);dit("pause : silence",e==AudioTrack.ecrits&&attend("pause",10));
 ui(()->l.reprend());dit("va jusqu'au bout",attend("fini",30000));dit("trois lignes lues",Lecture.idx==3);Thread.sleep(200);
 joue("2");dit("deuxième écoute",attend("lecture",5000));l.commande("va",2);Thread.sleep(50);dit("saut au verset",attend("lecture",5000)&&Lecture.idx==2);l.commande("stop",0);dit("arrêt",attend("arret",2000));Thread.sleep(200);
 AudioTrack.PANNE=true;joue("3");dit("panne audio : la voix du téléphone finit la lecture",attend("fini",20000)&&TextToSpeech.dits==3&&Lecture.erreur.contains("relais"));Thread.sleep(200);
 TextToSpeech.LANGUE=-1;joue("4");Thread.sleep(300);dit("aucune voix : arrêt avec message",attend("arret",8000)&&Lecture.erreur.startsWith("Aucune voix"));
 System.out.println(Lecture.diagnostic());System.exit(ko);}}
