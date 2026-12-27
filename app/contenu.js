'use strict';
// Contenu qui se met à jour par Internet. Ce fichier vérifie ce qui arrive ; l'application n'en affiche que du texte.
const DEPOT='https://github.com/DjifJohns/application-de-lecture-biblique-quotidienne',CODE=7;
const SOURCE='https://raw.githubusercontent.com/DjifJohns/application-de-lecture-biblique-quotidienne/main/app/contenu.json';
/** Rend un contenu sûr, ou null si le fichier est illisible. Les éléments mal formés sont écartés un par un. */
function verifie(x){
 if(!x||x.format!==1||!Number.isInteger(x.numero))return null;
 const T=(s,max=1500)=>typeof s=='string'&&s.trim()&&s.length<=max?s.replace(/[<>"`\\]/g,'').replace(/&/g,'et'):null;
 const R=r=>Array.isArray(r)&&r.length==4&&r.every(Number.isInteger)&&r[0]>0&&r[0]<67&&r[1]>0&&r[1]<=MOTS[r[0]-1].length&&r[2]>0&&r[3]>=r[2]&&r[3]<177?r.slice():null;
 const I=s=>typeof s=='string'&&/^[a-z0-9-]{1,40}$/.test(s)?s:null,D=s=>typeof s=='string'&&/^\d{4}-\d\d-\d\d$/.test(s)?s:null;
 const l=(a,f,max=400)=>(Array.isArray(a)?a:[]).slice(0,max).map(e=>{try{return f(e)}catch(z){return null}}).filter(Boolean);
 const plein=a=>a.every(Boolean)?a:null,O=o=>o&&typeof o=='object'&&!Array.isArray(o)?Object.entries(o).slice(0,2000):[];
 const P=(p,id)=>{const a=plein([T(p[0],120),R(p[1]),T(p[2]),T(p[3],400)]);if(a&&id)a.push(id);return a};
 const dico=(o,re)=>{const d={};for(const[k,v]of O(o))if(re.test(k)&&T(v))d[k]=T(v);return d};
 // Fiches et prières : mêmes colonnes que dans biblio.js et prieres.js.
 const L=(a,i)=>typeof a[i]=='string'&&a[i].length<4001&&a[i].trim()?a[i].replace(/[<>"`\\]/g,'').replace(/&/g,'et'):null,V=(a,i)=>typeof a[i]=='string'&&refs(a[i]).length?refs(a[i]).length==a[i].split(';').length?a[i]:null:null;
 const a=x.application||{};
 return{format:1,numero:x.numero,publie:D(x.publie)||'',
  semaines:l(x.semaines,s=>{const id=I(s.id),des=D(s.des),p=P(s.piste,id);return id&&des&&p?{id,des,piste:p}:null}),
  themes:l(x.themes,t=>{const id=I(t.id),pas=l(t.pas,p=>P(p));return id&&T(t.nom,120)&&T(t.dit,300)&&pas.length?{id,nom:T(t.nom,120),dit:T(t.dit,300),decor:Object.hasOwn(CIELS,t.decor)?t.decor:'aube',pas}:null},100),
  mots:l(x.mots,m=>plein([T(m[0],120),T(m[1]),R(m[2])])),questions:l(x.questions,m=>plein([T(m[0],200),T(m[1]),R(m[2])])),
  fiches:l(x.fiches,f=>plein([I(f[0]),RAYONS.some(r=>r.id==f[1])&&f[1],T(f[2],200),T(f[3],400),T(f[4],600),L(f,5),V(f,6),T(f[7],400)])),
  prieres:l(x.prieres,p=>{const a=plein([I(p[0]),T(p[1],120),T(p[2],200),T(p[3],400),T(p[4],800),V(p,5)&&p[5],T(p[6]),T(p[7]),T(p[8]),T(p[9]),V(p,10)]);return a?[...a,T(p[11])||'']:null}),
  notes:dico(x.notes,/^\d+\.\d+$/),corrections:dico(x.corrections,/^\d+\.\d+\.\d+$/),
  application:Number.isInteger(a.code)?{code:a.code,version:T(a.version,20)||'',dit:T(a.dit,400)||''}:null}}
const BASE={themes:THEMES.length,mots:MOTSCLES.length,questions:QUESTIONS.length,notes:{...NOTES}};
let CONTENU=null;
/** Une fiche reçue remplace celle qui porte le même identifiant, sinon elle s'ajoute. */
const fusionne=(T,base,neuf)=>{T.length=0;const n=new Map(neuf.map(x=>[x[0],x]));for(const x of base){T.push(n.get(x[0])||x);n.delete(x[0])}T.push(...n.values())};
/** Ajoute le contenu reçu à celui de l'application. Le rang 8 est réservé aux méditations de la semaine, la plus récente d'abord. */
function pose(c,jour){CONTENU=c;THEMES.length=BASE.themes;MOTSCLES.length=BASE.mots;QUESTIONS.length=BASE.questions;for(const k in NOTES)delete NOTES[k];Object.assign(NOTES,BASE.notes,c.notes);
 const s=c.semaines.filter(x=>x.des<=jour).sort((a,b)=>a.des<b.des?1:-1);
 THEMES.push({id:'semaine',nom:'Méditations de la semaine',dit:'Une nouvelle méditation chaque semaine, la plus récente en premier.',decor:'jardin',pas:s.map(x=>x.piste)});
 THEMES.push(...c.themes);fusionne(FICHES,FBASE,c.fiches);fusionne(PRIERES,PBASE,c.prieres);oublieCat();MOTSCLES.push(...c.mots);QUESTIONS.push(...c.questions)}
