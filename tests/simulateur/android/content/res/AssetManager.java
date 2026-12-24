package android.content.res;
public class AssetManager{java.io.File f(String p){return new java.io.File(android.content.Context.RACINE,p);}public String[] list(String p){String[] l=f(p).list();return l==null?new String[0]:l;}public java.io.InputStream open(String p)throws java.io.IOException{return new java.io.FileInputStream(f(p));}}
