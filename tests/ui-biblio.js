// Bibliothèque et rubrique Prier dans l'interface.
const{chromium}=require('playwright');const http=require('http'),fs=require('fs');const S=require('path').join(__dirname,'..')+'/';fs.mkdirSync(S+'sortie',{recursive:true});
const srv=http.createServer((q,r)=>{const p=S+'app/'+(q.url=='/'?'index.html':q.url.slice(1).split('?')[0]);fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':p.endsWith('.html')?'text/html':p.endsWith('.css')?'text/css':p.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(p.endsWith('app/app.js')?String(d).replace(/}\s*$/,'window.va=va;window.duRayon=duRayon}'):d)})}).listen(8129);
const E0=[];let ko=0;const ok=(n,x)=>{if(!x)ko++;console.log(x?'ok ':'ECHEC',n)};
(async()=>{
const b=await chromium.launch(),c=await b.newContext({viewport:{width:384,height:824}});const E=E0;const base=JSON.parse(fs.readFileSync(S+'app/contenu.json'));let neuf=null;
await c.route('https://raw.githubusercontent.com/**',r=>r.fulfill({body:JSON.stringify(neuf||base),headers:{'access-control-allow-origin':'*'}}));
await c.addInitScript(()=>{const st={e:'arret',i:0,j:'',err:''};window.__st=st;window.Natif={jouer(j){const f=JSON.parse(j);window.__f=f;Object.assign(st,{e:'lecture',i:f.i,j:f.j})},commande(k,n){if(k=='stop')st.e='arret';if(k=='va')st.i=n},etat:()=>JSON.stringify(st),vitesse(){},rappel(){},ecran(){},barre(){},diagnostic:()=>'',partager(t){window.__p=t}}});
const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>E.push(e.message));p.on('console',m=>m.type()=='error'&&E.push(m.text()));
const t=()=>p.textContent('main'),w=n=>p.waitForTimeout(n),s=n=>p.screenshot({path:S+`sortie/b-${n}.png`}),large=()=>p.evaluate(()=>{const m=document.querySelector('main');return m.scrollWidth<=m.clientWidth});
const demande=async q=>{await p.fill('#question',q);await p.press('#question','Enter');await p.waitForFunction(()=>{const v=document.querySelector('#vq');return v&&!v.textContent.includes('Je cherche')})};
const arrete=async()=>{await p.click('#lecteur [data-a=stop]');await w(100)};
await p.goto('http://localhost:8129/');await p.click('[data-a=commence]');await w(300);await p.locator('#question').scrollIntoViewIfNeeded();await s('accueil');
await demande('Pourquoi Dieu me laisse seul ?');ok('question depuis l’accueil',(await t()).includes('se sentent seuls'));ok('versets proposés',(await p.$$('#vq [data-a=lire]')).length>=4);await s('reponse');ok('largeur réponse',await large());
await p.click('#rep .btn[data-a=fiche]');await w(300);ok('fiche complète',(await t()).includes('Agar')&&(await p.$$('blockquote small')).length>=5);await s('fiche');await p.fill('#medf','Ma réponse');
await p.click('[data-a=ecouteTexte]');await w(300);ok('voix de la fiche',await p.evaluate(()=>__f.l.length>10&&!__f.l.some(l=>!l[0]||/[«»<]|undefined/.test(l[0]))));await arrete();
await p.click('.barre [data-a=retour]');await w(300);ok('retour à la réponse',(await t()).includes('suffisant'));
await demande('les dinosaures');ok('réponse manquante dite clairement',(await t()).includes('pas encore de réponse rédigée'));await s('sans');
await p.click('[data-a=demandeFiche]');ok('demande envoyée',await p.evaluate(()=>__p.includes('dinosaures')&&__p.includes('SUIVI.md')));
await p.click('[data-a=rayons]');await w(200);ok('question gardée',(await t()).includes('pas encore de réponse rédigée'));await s('rayons');ok('8 rayons',(await p.$$('[data-a=rayon]')).length==8);
neuf={...base,numero:base.numero+1,fiches:[...(base.fiches||[]),['dino','dur','Et les dinosaures ?','dinosaure dinosaures','La Bible n’en parle pas.','Un.\nDeux.','Gn 1.21','Pour toi ?']]};
await p.click('[data-a=requestion][data-i="0"]');await w(500);await p.click('[data-a=majBiblio]');await w(1500);ok('réponse arrivée par Internet',(await t()).includes('La Bible n’en parle pas.'));
await p.click('#nav [data-v=comprendre]');
for(let i=0;i<8;i++){await p.click(`[data-a=rayon][data-i="${i}"]`);await w(60);if(!await large()||!(await p.$$('[data-a=fiche]')).length)ok('rayon '+i,false);if(i==6)await s('rayon');await p.click('.barre [data-a=retour]')}
for(const id of await p.evaluate(()=>RAYONS.flatMap(r=>duRayon(r.id).map(f=>f.id)))){await p.evaluate(i=>va({v:'fiche',i}),id);await w(15);if(!await large()||/undefined|null/.test(await t()))ok('fiche '+id,false)}
await p.click('#nav [data-v=comprendre]');await p.click('[data-s=prier]');await w(150);await s('prier');ok('18 prières',(await p.$$('[data-a=priere]')).length==18);ok('8 sources',(await p.$$('details')).length==8);
for(const id of await p.evaluate(()=>PRIERES.map(x=>x[0]))){await p.evaluate(i=>va({v:'priere',i}),id);await w(30);if(!await large()||/undefined|null/.test(await t()))ok('prière '+id,false)}
await p.evaluate(()=>va({v:'priere',i:'esprits'}));await w(300);await s('priere');await p.click('[data-a=ecouteTexte]');await w(400);
const l=await p.evaluate(()=>__f.l);console.log(l.map(x=>x[0].slice(0,70)+' | '+x[2]).join('\n'));ok('voix de la prière, silences',l.filter(x=>x[2]>=15000).length==3&&!l.some(x=>!x[0]||/undefined|[«»]/.test(x[0])));
await p.click('#nav [data-v=comprendre]');await p.click('[data-a=ouvrirLu]');await w(200);ok('retour à la prière par le lecteur',(await p.textContent('h1')).includes('mauvais esprit'));await arrete();
await p.click('[data-a=prie]');ok('jour de prière compté',(await t()).includes('Tu as prié ainsi 1 jour.'));await p.fill('#medp','Demande');await p.reload();await w(400);
await p.click('#nav [data-v=carnet]');ok('notes dans le carnet',(await t()).includes('Ma réponse')&&(await t()).includes('Prière : Repousser'));
await p.click('#nav [data-v=comprendre]');await p.click('[data-a=videQuest]');ok('questions effacées',!(await t()).includes('Mes dernières questions'));
console.log('erreurs',E);await b.close();srv.close();process.exit(ko||E.length?1:0)})().catch(e=>{console.log(e.message,E0);process.exit(1)});
