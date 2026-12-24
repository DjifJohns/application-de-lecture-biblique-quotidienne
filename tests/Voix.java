import com.k2fsa.sherpa.onnx.*;import java.nio.file.*;import java.util.regex.*;
public class Voix{public static void main(String[] a)throws Exception{String m="moteur/";
OfflineTts t=new OfflineTts(OfflineTtsConfig.builder().setModel(OfflineTtsModelConfig.builder().setVits(OfflineTtsVitsModelConfig.builder().setModel(m+"voix.onnx").setTokens(m+"tokens.txt").setDataDir(m+"espeak-ng-data").build()).setNumThreads(1).setDebug(false).build()).setMaxNumSentences(1).build());
int n=0,vide=0;double d=0,c=0;long fin=System.currentTimeMillis()+40000;int pas=Integer.parseInt(a[1]);
Matcher x=Pattern.compile("\"([^\"]+)\"").matcher(new String(Files.readAllBytes(Paths.get("app/bible/"+a[0]+".json")),"UTF-8"));int k=0;
while(x.find()&&System.currentTimeMillis()<fin){if(k++%pas!=0)continue;String s=x.group(1).replace("– Pause.","").replace('\u202f',' ').replaceAll("(^|\\s)– ","$1").trim();if(s.isEmpty())s="…";
for(String p:s.split("(?<=[.!?;])\\s+")){long y=System.nanoTime();float[] f=t.generate(p,0,.9f).getSamples();c+=(System.nanoTime()-y)/1e9;d+=f.length/22050.;n++;if(f.length<1000){vide++;System.out.println("VIDE: "+p);}}}
System.out.printf("livre %s : %d phrases, %.0f s d'audio, vitesse x%.0f, vides %d%n",a[0],n,d,d/c,vide);}}
