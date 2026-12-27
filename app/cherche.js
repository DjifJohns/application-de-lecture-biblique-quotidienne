'use strict';
// Recherche de la Bibliothèque, entièrement sur le téléphone. Elle retrouve des textes écrits et des versets ; elle n'invente aucune réponse.
const plat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'").replace(/œ/g,'oe').toLowerCase();
/** Lecture des livres, fournie par app.js. */
const LIT={livre:null};
const FBASE=FICHES.slice(),PBASE=PRIERES.slice();
/** « Ps 23.4-5; Jn 3.16 » → [[19,23,4,5],[43,3,16,16]], sans les références inconnues. */
const refs=s=>s.split(';').map(r=>{const m=r.trim().match(/^(\S+) (\d+)\.(\d+)(?:-(\d+))?$/),b=m?LIVRES.findIndex(l=>l[1]==m[1])+1:0;return b&&MOTS[b-1][m[2]-1]?[b,+m[2],+m[3],+(m[4]||m[3])]:null}).filter(Boolean);
const VIDES=new Set('le la les un une des de du d l a au aux et ou ni mais donc or car que qu qui quoi quel quelle quels quelles dont ce cet cette ces c ca cela ceci je j tu il elle on nous vous ils elles me m te t se s lui leur leurs y en ne n pas plus moins est es suis sont etre ete etait avoir ai as avons avez ont avait fait faire fais faut dit dire dis comment pourquoi quand si dans par pour sur sous avec sans chez vers mon ma mes ton ta tes son sa ses notre nos votre vos moi toi soi tres trop bien tout tous toute toutes comme aussi alors puis peut peux peuvent dois doit doivent veux veut voudrais aimerais bible biblique verset versets passage explique signifie question sujet chose choses quelqu quelque quelques autre autres jamais toujours encore entre lorsque permet permettre permis laisse laisser cherche chercher arrive arriver sens sent sentir contre probleme problemes vraiment accord existe existent cherche savoir dieu seigneur eternel'.split(' '));
/** Racine approchée d'un mot français, pour que « pardonner » et « pardon » se rejoignent. */
const racine=w=>{if(w.length<4)return w;let r=w.replace(/(ements?|ations?|ateurs?|euses?|eux|ives?|ifs?|ables?|ibles?|issent|issant|aient|erons|eront|erai|erait|ances?|ences?|iques?|ites?|ees?|ant|ent|ais|ait|ions|ons|iez|ez|er|ir|ie|es|s|x|e|t)$/,'');if(r.length<3)r=w.replace(/[sxe]$/,'');return r.replace(/(.)\1$/,'$1')};
const motsDe=t=>plat(t).replace(/['’]/g,' ').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!VIDES.has(w)),decoupe=t=>motsDe(t).map(racine);
let FAM=null;const famille=r=>{if(!FAM){FAM={};for(const g of FAMILLES){const l=[...new Set(decoupe(g))];for(const x of l){const f=FAM[x]||(FAM[x]=new Set());l.forEach(y=>f.add(y))}}}return FAM[r]||new Set()};
/** Mots de la question avec leur poids : 1 pour ceux écrits, moins pour ceux de la même famille. */
const demande=q=>{const m=[...new Set(decoupe(q))];return m.map(x=>({x,f:[...famille(x)].filter(y=>!m.includes(y))}))};
/** Toutes les réponses rédigées, sous une même forme. */
function catalogue(){const o=[];
 for(const[id,r,q,m,c,t,v]of FICHES)o.push({k:'fiche',id,t:q,c,champs:[[q,3.3],[m,3],[c,1],[t,.5]]});
 for(const[k,L]of[['mots',MOTSCLES],['dur',QUESTIONS]])L.forEach(x=>o.push({k:'fiche',id:idCourt(k,x[0]),t:x[0],c:x[1],champs:[[x[0],3.3],[x[1],.7]]}));
 for(const p of PRIERES)o.push({k:'priere',id:p[0],t:p[1],c:p[2],champs:[[p[1],3],[p[3],3],[p[2],1.5],[p[4],.5]]});
 THEMES.forEach((h,i)=>h.pas.forEach((p,n)=>o.push({k:'theme',id:i,n,t:p[0],c:h.nom,champs:[[p[0],2.5],[h.nom,h.id=='semaine'?0:2],[p[2],1],[p[3],.7]]})));
 PARTIES.forEach((h,i)=>h.pistes.forEach((p,n)=>o.push({k:'partie',id:i,n,t:p[0],c:h.nom,champs:[[p[0],2.5],[p[2],1],[p[3],.7]]})));
 for(const e of o){e.w={};for(const[t,p]of e.champs)for(const x of new Set(decoupe(t)))e.w[x]=Math.max(e.w[x]||0,p);delete e.champs}
 const df={};for(const e of o)for(const x in e.w)df[x]=(df[x]||0)+1;return{o,df,n:o.length}}
const idCourt=(k,t)=>k+'-'+plat(t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,34);
let CAT=null;const oublieCat=()=>{CAT=null};
/** Classe les textes. « part » : part de la question réellement couverte, entre 0 et 1. */
function trouve(q){const D=demande(q);if(!D.length)return[];if(!CAT)CAT=catalogue();const idf=x=>Math.log(1+CAT.n/((CAT.df[x]||0)+.5));
 const tot=D.reduce((s,d)=>s+idf(d.x)*3,0);
 return CAT.o.map(e=>{let s=0;for(const d of D){let m=(e.w[d.x]||0);for(const y of d.f)m=Math.max(m,(e.w[y]||0)*.6);s+=m*idf(d.x)}return{...e,part:s/tot}}).filter(e=>e.part>.16).sort((a,b)=>b.part-a.part)}
const REPOND=.45;
const repond=q=>{const r=trouve(q).find(e=>e.k=='fiche'||e.k=='priere');return r&&r.part>=REPOND?r:null};
// Index des versets, construit une fois à la première question.
let IDX=null;async function index(){if(IDX)return IDX;const p=new Map(),T=[];for(let b=1;b<=66;b++){(await LIT.livre(b)).forEach((C,c)=>C.forEach((t,v)=>{const n=T.length;T.push([b,c+1,v+1]);for(const x of new Set(motsDe(t).flatMap(w=>[racine(w),'='+w.replace(/[sx]$/,'')]))){let l=p.get(x);if(!l)p.set(x,l=[]);l.push(n)}}));if(b%6==0)await new Promise(r=>setTimeout(r))}return IDX={p,T}}
async function versetsPour(q,max=8){const D=demande(q);if(!D.length)return[];for(const w of motsDe(q)){const d=D.find(d=>d.x==racine(w));if(d)d.m='='+w.replace(/[sx]$/,'')}const{p,T}=await index(),s=new Map(),nb=new Map();
 for(const d of D){const vu=new Map();for(const[x,w]of[[d.m,1],[d.x,.65],...d.f.map(y=>[y,.45])]){const l=p.get(x)||[],i=Math.log(1+T.length/(l.length+1));for(const n of l)vu.set(n,Math.max(vu.get(n)||0,w*i))}for(const[n,w]of vu){s.set(n,(s.get(n)||0)+w);nb.set(n,(nb.get(n)||0)+1)}}
 const min=D.length>2?2:1;return[...s].filter(([n])=>nb.get(n)>=min).sort((a,b)=>b[1]*nb.get(b[0])-a[1]*nb.get(a[0])||a[0]-b[0]).slice(0,max).map(([n])=>T[n])}
