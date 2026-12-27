// Écrans de la rubrique Comprendre, avec l'ancien état d'un utilisateur de la 1.2.
const{chromium}=require('playwright');const http=require('http'),fs=require('fs');
const S=require('path').join(__dirname,'..')+'/';fs.mkdirSync(S+'sortie',{recursive:true});
const srv=http.createServer((q,r)=>{const p=S+'app/'+(q.url=='/'?'index.html':q.url.slice(1).split('?')[0]);fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':p.endsWith('.html')?'text/html':p.endsWith('.css')?'text/css':p.endsWith('.js')?'text/javascript':'application/octet-stream'});r.end(p.endsWith('app/app.js')?String(d).replace(/}\s*$/,'window.va=va;window.lit=()=>S}'):d)})}).listen(8124);
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:384,height:824}});
await c.addInitScript(()=>{const st={e:'arret',i:0,j:'',err:''};window.__st=st;window.Natif={jouer(j){const f=JSON.parse(j);window.__f=f;Object.assign(st,{e:'lecture',i:f.i,j:f.j})},commande(k,n){if(k=='stop')st.e='arret';if(k=='va')st.i=n},etat:()=>JSON.stringify(st),vitesse(){},rappel(){},ecran(){},barre(){},partager(t){window.__p=t}}});
await c.route('https://raw.githubusercontent.com/**',r=>r.fulfill({path:__dirname+'/../app/contenu.json',headers:{'access-control-allow-origin':'*'}}));
const p=await c.newPage(),E=[];p.on('pageerror',e=>E.push(e.message));p.on('console',m=>m.type()=='error'&&E.push(m.text()));
let ko=0;const s=n=>p.screenshot({path:S+`sortie/c-${n}.png`}),ok=(n,x)=>{console.log(x?'ok ':'ECHEC',n);if(!x)ko++},w=t=>p.waitForTimeout(t);
const large=()=>p.evaluate(()=>{const m=document.querySelector('main');return m.scrollWidth<=m.clientWidth});
await p.goto('http://localhost:8124/');await p.click('[data-a=commence]');await w(200);
await p.evaluate(()=>{const x=JSON.parse(localStorage.lampe1);delete x.med;localStorage.lampe1=JSON.stringify(x)});await p.reload();await w(300);
ok('explication du jour',(await p.textContent('main')).includes('deux séries de trois jours'));
await p.click('[data-a=onglet][data-v=comprendre]');await p.click('[data-s=parties]');await w(200);await s('parties');ok('13 parties',(await p.$$('.etape')).length==13);ok('largeur parties',await large());
for(let i=0;i<13;i++){await p.evaluate(i=>va({v:'partie',i}),i);await w(60);if(!await large()||(await p.$$('blockquote small')).length!=(await p.$$('blockquote')).length)ok('partie '+i,false)}
await p.evaluate(()=>va({v:'partie',i:9}));await w(300);await s('partie');await p.click('[data-a=ecouteFiche]:not([data-n])');await w(300);ok('voix de la partie',await p.evaluate(()=>__f.l.length>12&&!__f.l.some(l=>/[«»<]|undefined/.test(l[0]))));
await p.evaluate(()=>{const m=document.querySelector('main');m.scrollTop=m.scrollHeight});await w(100);await s('pistes');
await p.click('[data-a=onglet][data-v=comprendre]');await p.click('[data-s=mediter]');await w(100);await s('mediter');ok('10 parcours',(await p.$$('.etape')).length==10);
await p.click('[data-a=theme][data-i="0"]');await w(300);await p.fill('#med0','Ma prière <i>');await s('theme');ok('largeur thème',await large());
await p.click('[data-a=ecouteFiche][data-n="1"]');await w(400);const l=await p.evaluate(()=>__f.l);console.log(l.map(x=>x[0].slice(0,60)+' | '+x[2]).join('\n'));ok('silences',l.filter(x=>x[2]==15000).length==2);
await p.evaluate(()=>va({v:'comprendre'}));await p.click('[data-a=ouvrirLu]');await w(300);ok('retour à la méditation',(await p.textContent('h1')).includes('peur'));
await p.evaluate(n=>{__st.i=n;__st.e='fini'},l.length);await w(900);ok('marquée méditée',await p.evaluate(()=>!!lit().med['t0.1']));
await p.reload();await w(300);await p.evaluate(()=>va({v:'theme',i:0}));await w(200);ok('réponse gardée',await p.inputValue('#med0')=='Ma prière <i>');
await p.click('[data-a=onglet][data-v=carnet]');await w(200);await s('carnet');ok('réponse dans le carnet',(await p.textContent('main')).includes('Ma prière <i>'));await p.click('[data-a=exporte]');await w(200);ok('réponse exportée',(await p.evaluate(()=>__p)).includes('Ma prière <i>'));
await p.click('[data-a=onglet][data-v=comprendre]');await p.click('[data-s=biblio]');await p.click('[data-a=rayon][data-i="7"]');await w(100);await s('reperes');ok('mots importants',(await p.$$('[data-a=fiche]')).length>=19);ok('largeur repères',await large());
await p.click('[data-a=fiche] >> nth=0');await w(200);await p.click('[data-a=lire]');await w(500);ok('renvoi au verset',(await p.textContent('.barre b'))=='Jérémie 31');
await p.evaluate(()=>va({v:'livre',i:1,b:1}));await w(200);
console.log('erreurs',E);await b.close();srv.close();process.exit(ko||E.length?1:0)})().catch(e=>{console.log(e.message);process.exit(1)});
