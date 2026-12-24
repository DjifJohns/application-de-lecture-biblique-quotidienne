package com.k2fsa.sherpa.onnx;

/** Remplace la classe du même nom de sherpa-onnx (Apache 2.0) : mêmes méthodes natives, sans les
 *  variantes à lambda, dont l'outil de compilation Android utilisé ici ne sait pas se passer. */
public class OfflineTts {
  private long ptr;
  public OfflineTts(OfflineTtsConfig c){ LibraryLoader.maybeLoad(); ptr=newFromFile(c); if(ptr==0) throw new IllegalArgumentException("Configuration de la voix refusée"); }
  public int getSampleRate(){ return getSampleRate(ptr); }
  public int getNumSpeakers(){ return getNumSpeakers(ptr); }
  public GeneratedAudio generateWithConfig(String t,GenerationConfig g){ return generateWithConfigImpl(ptr,t,g,null); }
  private native int getSampleRate(long p);
  private native int getNumSpeakers(long p);
  private native GeneratedAudio generateWithConfigImpl(long p,String t,GenerationConfig g,OfflineTtsCallback c);
  private native long newFromFile(OfflineTtsConfig c);
}
