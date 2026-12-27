// Vérifie app/contenu.json : rien n'est écarté, les versets existent, les identifiants sont uniques, et un contenu piégé est neutralisé.
const fs=require('fs');process.chdir(require('path').join(__dirname,'..'));
const src=['mots','donnees','comprendre','decor','biblio','prieres','contenu','cherche'].map(f=>fs.readFileSync(`app/${f}.js`,'utf8').replace(/'use strict';/,'')).join('\n');
const{verifie,pose,THEMES,NOTES,nom}=new Function(src+';return{verifie,pose,THEMES,NOTES,nom:b=>LIVRES[b-1][1]}')();
const brut=JSON.parse(fs.readFileSync('app/contenu.json')),c=verifie(brut);let ko=0;const ok=(n,x)=>{if(!x)ko++;console.log(x?'ok ':'ECHEC',n)};
ok('fichier accepté',!!c);for(const k of['semaines','themes','mots','questions'])ok(`${k} : ${c[k].length}`,c[k].length==brut[k].length&&c.themes.every((t,i)=>t.pas.length==brut.themes[i].pas.length));
for(const k of['notes','corrections'])ok(`${k} : ${Object.keys(c[k]).length}`,Object.keys(c[k]).length==Object.keys(brut[k]).length);
for(const k of['fiches','prieres'])ok(`${k} : ${c[k].length}`,c[k].length==(brut[k]||[]).length&&JSON.stringify(c[k])==JSON.stringify(brut[k]||[]));
ok('texte inchangé par le filtre',JSON.stringify([c.semaines.map(s=>s.piste.slice(0,4)),c.themes.map(t=>t.pas),c.mots,c.questions,c.notes])==JSON.stringify([brut.semaines.map(s=>s.piste),brut.themes.map(t=>t.pas),brut.mots,brut.questions,brut.notes]));
const ids=[...c.semaines,...c.themes].map(x=>x.id);ok('identifiants uniques',new Set(ids).size==ids.length&&!ids.includes('semaine'));
const L={},V=([b,x,v,z])=>((L[b]||(L[b]=JSON.parse(fs.readFileSync(`app/bible/${b}.json`))))[x-1]||[]).slice(v-1,z);
for(const[t,r]of[...c.semaines.map(s=>s.piste),...c.themes.flatMap(t=>t.pas),...c.mots.map(m=>[m[0],m[2]]),...c.questions.map(m=>[m[0],m[2]])]){const v=V(r);if(v.length!=r[3]-r[2]+1)ok('verset absent : '+t,false);if(process.argv[2])console.log(`[${t}] ${nom(r[0])} ${r[1]}.${r[2]}-${r[3]} ${v.join(' ').slice(0,260)}`)}
for(const k in c.notes){const[b,x]=k.split('.');if(!V([b,x,1,1]).length)ok('chapitre absent '+k,false)}for(const k in c.corrections){const[b,x,v]=k.split('.').map(Number);if(!V([b,x,v,v]).length)ok('correction sans verset '+k,false)}
const p=verifie({format:1,numero:9,themes:[{id:'x',nom:'<img src=x onerror=alert(1)>',dit:'a"b',decor:'constructor',pas:[['t',[1,1,1,1],'e','q'],['t',[99,1,1,1],'e','q'],null]},{id:'"><b>',nom:'a',dit:'b',pas:[]}],notes:{'1.1':'<script>','__proto__':'x'},semaines:'oups'});
ok('contenu piégé neutralisé',p.themes.length==1&&p.themes[0].pas.length==1&&p.themes[0].decor=='aube'&&!/[<>"]/.test(p.themes[0].nom+p.themes[0].dit+p.notes['1.1']));ok('format inconnu refusé',!verifie({format:2,numero:1})&&!verifie(null)&&!verifie([]));
pose(c,'2026-12-29');ok('dates respectées',THEMES[8].pas.length==2&&THEMES[8].pas[0][4]=='s2026-12-28');pose(c,'2026-12-29');ok('pose répétable',THEMES.length==9+c.themes.length);
process.exit(ko?1:0);
