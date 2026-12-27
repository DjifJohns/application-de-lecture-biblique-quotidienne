// Bibliothèque et prières : références existantes, identifiants uniques, bonnes réponses aux questions courantes.
const fs=require('fs');process.chdir(require('path').join(__dirname,'..'));let ko=0;const ok=(n,x)=>{if(!x)ko++;if(!x||process.argv[2])console.log(x?'ok ':'ECHEC',n)};
const s=['mots','donnees','comprendre','decor','biblio','prieres','contenu','cherche'].map(f=>fs.readFileSync('app/'+f+'.js','utf8').replace(/'use strict';/,'')).join('\n');
const C={},livre=async b=>C[b]||(C[b]=JSON.parse(fs.readFileSync('app/bible/'+b+'.json')));
const o=new Function(s+';return{LIT,FICHES,PRIERES,RAYONS,CIELS,refs,trouve,repond,versetsPour,verifie,pose}')();o.LIT.livre=livre;
(async()=>{
let n=0;
for(const[id,...x]of[...o.FICHES.map(f=>[f[0],f[6]]),...o.PRIERES.map(p=>[p[0],p[5],p[10]])])for(const r of x){
 const l=o.refs(r);ok('références de '+id,l.length==r.split(';').length);
 for(const[b,c,v,z]of l){n++;ok(`${id} ${b}.${c}.${v}-${z}`,z>=v&&(await livre(b))[c-1].length>=z)}}
for(const T of[o.FICHES,o.PRIERES])ok('identifiants uniques',new Set(T.map(x=>x[0])).size==T.length);
ok('rayons connus',o.FICHES.every(f=>f.length==8&&o.RAYONS.some(r=>r.id==f[1]))&&o.PRIERES.every(p=>p.length==12)&&o.RAYONS.every(r=>o.CIELS[r.decor]));
const Q={'j’ai peur':'peur','je veux mourir':'mourir','j’ai envie de me suicider':'mourir','je me sens seul':'solitude','comment chasser un mauvais esprit':'esprits','ma famille est maudite':'malediction','pourquoi il y a deux testaments':'parties','qui a écrit la bible':'auteurs','je suis en colère contre mon frère':'colere','dois-je payer la dîme ?':'dime','j’ai perdu mon père':'deuil','problème d’argent et de dettes':'argent','peut-on manger du porc':'aliments','comment prier le matin':'matin','la fin du monde':'apocalypse','mon mari me trompe':'divorce','j’ai peur de l’avenir':'inquietude','comment savoir si Dieu me parle':'volonte'};
for(const[q,id]of Object.entries(Q)){const r=o.repond(q);ok(`« ${q} » → ${r&&r.id}`,r&&r.id==id)}
for(const q of['les dinosaures','aaa zzz','','le football'])ok(`pas de fausse réponse : « ${q} »`,!o.repond(q));
const v=await o.versetsPour('lampe à mes pieds');ok('verset retrouvé',v.some(x=>x+''=='19,119,105'));
// Contenu en ligne : ajout, remplacement, rejet.
const f=['neuve','coeur','Et les dinosaures ?','dinosaure dinosaures','Bref.','Un.\nDeux.','Gn 1.21','Pour toi ?'];
const c=o.verifie({format:1,numero:9,fiches:[f,[...f.slice(0,6),'Xx 1.1','q'],['peur',...o.FICHES[0].slice(1,4),'Réponse revue.',...o.FICHES[0].slice(5)]],prieres:[['x','<b>t','d','m','i','Ps 1.1','a','b','c','d','Ps 1.2','']]});
const a=o.FICHES.length;ok('fiche mal formée écartée',c.fiches.length==2);
o.pose(c,'2026-12-29');o.pose(c,'2026-12-29');
ok('fiche ajoutée une fois',o.FICHES.length==a+1&&o.repond('les dinosaures')?.id=='neuve');
ok('fiche remplacée',o.FICHES.find(x=>x[0]=='peur')[4]=='Réponse revue.');
ok('prière ajoutée, balises retirées',o.PRIERES.at(-1)[1]=='bt');
console.log(`${a} fiches, ${o.PRIERES.length-1} prières, ${n} références, ${ko} erreur(s)`);process.exit(ko?1:0)})();
