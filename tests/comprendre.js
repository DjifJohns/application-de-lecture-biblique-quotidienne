// Affiche chaque verset cité et vérifie que toutes les références existent.
const fs=require('fs');process.chdir(require('path').join(__dirname,'..'));
eval(fs.readFileSync('app/mots.js','utf8').replace('const','var')+['donnees','comprendre'].map(f=>fs.readFileSync(`app/${f}.js`,'utf8').replace(/'use strict';/,'').replace(/^const /gm,'var ')).join('\n'));
const B={},livre=b=>B[b]||(B[b]=JSON.parse(fs.readFileSync(`app/bible/${b}.json`)));let ko=0,n=0;
const voir=(t,[b,c,v,z])=>{n++;const C=livre(b)[c-1];if(!C||!C[z-1]||v>z){ko++;console.log('ABSENT',t,b,c,v,z);return}if(process.argv[2])console.log(`[${t}] ${LIVRES[b-1][1]} ${c}.${v}-${z} ${C.slice(v-1,z).join(' ').slice(0,230)}`)};
for(const p of PARTIES){p.pistes.forEach(x=>voir(x[0],x[1]));p.passages.forEach(([b,c])=>{n++;if(!livre(b)[c-1]){ko++;console.log('ABSENT',p.nom,b,c)}})}
THEMES.forEach(t=>t.pas.forEach(x=>voir(x[0],x[1])));[...MOTSCLES,...QUESTIONS].forEach(x=>voir(x[0],x[2]));
for(const k in NOTES){const[b,c]=k.split('.');n++;if(!livre(b)[c-1]){ko++;console.log('ABSENT note',k)}}
for(let b=1;b<67;b++)if(partieDe(b,1)<0){ko++;console.log('livre sans partie',b)}
console.log(n,'références,',ko,'erreur(s)');process.exit(ko?1:0);
