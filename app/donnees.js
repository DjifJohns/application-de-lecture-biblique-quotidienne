'use strict';
// [nom, abrégé, section, décor, introduction, question pour méditer]
const LIVRES=[
['Genèse','Gn','Loi','creation','Les commencements : la création, la rupture, le déluge, puis la famille d’Abraham, d’Isaac, de Jacob et de Joseph. Tout le reste de la Bible part d’ici.','Quelle promesse Dieu fait-il, et qui l’a entendue ?'],
['Exode','Ex','Loi','desert','Dieu libère Israël de l’esclavage en Égypte, fait alliance au Sinaï et vient habiter au milieu de son peuple.','De quoi Dieu libère-t-il, et pour quoi faire ?'],
['Lévitique','Lv','Loi','feu','Comment un peuple imparfait peut-il vivre près d’un Dieu saint ? Sacrifices, prêtres et vie quotidienne. Le cœur du livre est le chapitre 16.','Que dit ce rite sur la sainteté et sur le pardon ?'],
['Nombres','Nb','Loi','desert','Quarante ans dans le désert : un peuple qui doute et se plaint, un Dieu qui reste fidèle.','Où le peuple a-t-il manqué de confiance ? Et moi ?'],
['Deutéronome','Dt','Loi','montagne','Les derniers discours de Moïse avant l’entrée dans le pays : se souvenir, aimer Dieu, choisir la vie.','De quoi dois-je me souvenir aujourd’hui ?'],
['Josué','Jos','Histoire','montagne','L’entrée dans le pays promis sous la conduite de Josué, et le partage entre les tribus.','Quel pas de confiance est demandé ici ?'],
['Juges','Jg','Histoire','montagne','Un cycle qui se répète : le peuple oublie Dieu, tombe sous l’oppression, crie, et Dieu envoie un libérateur. Le récit est dur et montre une société qui se défait.','Quel engrenage vois-je se répéter ?'],
['Ruth','Rt','Histoire','champs','Une étrangère fidèle, une veuve, des champs de Bethléem : la bonté ordinaire prépare la lignée de David.','Quel geste de fidélité change l’histoire ?'],
['1 Samuel','1S','Histoire','montagne','De Samuel à Saül puis David : Israël réclame un roi, et Dieu regarde au cœur.','Qu’est-ce que Dieu voit que les autres ne voient pas ?'],
['2 Samuel','2S','Histoire','ville','Le règne de David : ses victoires, la promesse d’une dynastie, sa faute et ses conséquences.','Comment David réagit-il quand on le reprend ?'],
['1 Rois','1R','Histoire','ville','La gloire de Salomon et le temple, puis le royaume coupé en deux. Élie se lève face aux idoles.','À quoi le cœur du roi s’attache-t-il ?'],
['2 Rois','2R','Histoire','ville','D’Élisée jusqu’à la chute de Samarie et de Jérusalem : les avertissements des prophètes et l’exil.','Quel avertissement n’a pas été écouté ?'],
['1 Chroniques','1Ch','Histoire','ville','L’histoire relue après l’exil : les généalogies, puis David et la préparation du temple. Les listes disent : « vous avez une place dans cette histoire ».','Qu’est-ce que l’auteur veut que le peuple retienne ?'],
['2 Chroniques','2Ch','Histoire','ville','De Salomon à l’exil, vu depuis le temple et les rois de Juda qui cherchent Dieu ou l’abandonnent.','Que se passe-t-il quand quelqu’un revient à Dieu ?'],
['Esdras','Esd','Histoire','ville','Le retour de l’exil : reconstruire le temple et réapprendre la Loi.','Qu’est-ce qui doit être rebâti en premier ?'],
['Néhémie','Né','Histoire','ville','Un échanson devient bâtisseur : relever les murailles de Jérusalem malgré l’opposition.','Comment Néhémie unit-il prière et action ?'],
['Esther','Est','Histoire','ville','En Perse, une reine juive risque sa vie pour son peuple. Dieu n’est jamais nommé, à toi de le chercher.','Où vois-tu Dieu agir sans être nommé ?'],
['Job','Jb','Sagesse','nuit','Un homme juste souffre sans comprendre. Un long poème où l’on ose questionner Dieu.','Quelle parole console, laquelle blesse ?'],
['Psaumes','Ps','Sagesse','champs','Cent cinquante prières chantées : louange, colère, peur, reconnaissance. On y apprend à tout dire à Dieu.','Quelle phrase puis-je prier avec mes propres mots ?'],
['Proverbes','Pr','Sagesse','champs','L’art de bien vivre : parole, travail, argent, amitié. Ce sont des principes généraux, pas des garanties.','Quel proverbe puis-je mettre en pratique aujourd’hui ?'],
['Ecclésiaste','Ec','Sagesse','nuit','« Vanité des vanités » : un sage regarde la vie en face et cherche ce qui tient vraiment.','Après quoi est-ce que je cours ?'],
['Cantique','Ct','Sagesse','jardin','Un poème d’amour, longtemps lu aussi comme image de l’amour de Dieu et de son peuple.','Qu’est-ce que ce poème célèbre ?'],
['Ésaïe','És','Prophètes','montagne','Jugement et consolation : le Dieu saint, le Serviteur souffrant, une création nouvelle.','Quel visage de Dieu apparaît ici ?'],
['Jérémie','Jr','Prophètes','ville','Le prophète qui pleure : quarante ans d’appels avant la chute de Jérusalem, et la promesse d’une nouvelle alliance.','Qu’est-ce qui brise le cœur du prophète ?'],
['Lamentations','Lm','Prophètes','nuit','Cinq poèmes de deuil sur Jérusalem détruite. Au centre, une lueur : les bontés de l’Éternel ne sont pas épuisées.','Quelle peine puis-je déposer devant Dieu ?'],
['Ézéchiel','Éz','Prophètes','desert','Visions en exil : la gloire de Dieu quitte le temple, puis des ossements reprennent vie.','Qu’est-ce qui, chez moi, a besoin de reprendre vie ?'],
['Daniel','Dn','Prophètes','nuit','Rester fidèle à Babylone : des récits à la cour, puis des visions sur les empires et le règne de Dieu.','Qu’est-ce que Daniel refuse de céder ?'],
['Osée','Os','Prophètes','champs','Un mariage trahi devient l’image de l’amour tenace de Dieu.','Comment Dieu aime-t-il ici ?'],
['Joël','Jl','Prophètes','champs','Une invasion de sauterelles, un appel à revenir à Dieu, et la promesse de l’Esprit.','À quoi ressemble un vrai retour ?'],
['Amos','Am','Prophètes','montagne','Un berger dénonce l’injustice sociale et un culte sans droiture.','Quelle injustice ce texte met-il en lumière ?'],
['Abdias','Ab','Prophètes','montagne','Le plus court livre de l’Ancien Testament : contre l’orgueil d’Édom.','Où l’orgueil m’aveugle-t-il ?'],
['Jonas','Jon','Prophètes','mer','Un prophète fuit sa mission, car il sait que Dieu pardonne même à ses ennemis.','À qui ai-je du mal à souhaiter du bien ?'],
['Michée','Mi','Prophètes','montagne','Pratiquer la justice, aimer la miséricorde, marcher humblement avec Dieu.','Comment vivre Michée 6.8 cette semaine ?'],
['Nahum','Na','Prophètes','ville','La fin annoncée de Ninive, l’empire cruel.','Que dit ce texte à ceux qui sont opprimés ?'],
['Habacuc','Ha','Prophètes','montagne','Un dialogue franc : « Jusques à quand ? ». La réponse : le juste vivra par sa foi.','Quelle question ai-je envie de poser à Dieu ?'],
['Sophonie','So','Prophètes','ville','Le jour de l’Éternel, puis un Dieu qui se réjouit de son peuple.','Qu’est-ce que cela change, un Dieu qui se réjouit ?'],
['Aggée','Ag','Prophètes','ville','« Considérez attentivement vos voies » : remettre la maison de Dieu en priorité.','Qu’est-ce que j’ai laissé en chantier ?'],
['Zacharie','Za','Prophètes','nuit','Des visions nocturnes pour encourager ceux qui rebâtissent, et un roi humble monté sur un âne.','Quelle espérance est donnée aux découragés ?'],
['Malachie','Ml','Prophètes','ville','Un débat entre Dieu et un peuple las, dernier livre de l’Ancien Testament.','Où ma foi est-elle devenue routine ?'],
['Matthieu','Mt','Évangiles','montagne','Jésus, le Messie attendu, enseigne comme un nouveau Moïse. À ne pas manquer : le Sermon sur la montagne, chapitres 5 à 7.','Qu’est-ce que Jésus dit du royaume des cieux ?'],
['Marc','Mc','Évangiles','mer','Le récit le plus court et le plus vif : qui est cet homme ?','Comment les gens réagissent-ils à Jésus ?'],
['Luc','Lc','Évangiles','champs','Une enquête soignée, attentive aux pauvres, aux femmes et aux exclus.','Qui Jésus remarque-t-il, que les autres ignorent ?'],
['Jean','Jn','Évangiles','aube','La Parole faite chair : sept signes et de longues conversations, « afin que vous croyiez ».','Que révèle Jésus sur lui-même ?'],
['Actes','Ac','Église','mer','L’Esprit pousse les disciples de Jérusalem jusqu’à Rome.','Où l’Esprit ouvre-t-il un passage inattendu ?'],
['Romains','Rm','Lettres','ville','L’Évangile expliqué pas à pas : tous ont besoin de grâce, tous peuvent la recevoir par la foi.','Quel est l’argument de Paul dans ce chapitre ?'],
['1 Corinthiens','1Co','Lettres','ville','Une Église divisée reçoit des réponses concrètes. Au sommet : l’amour (13) et la résurrection (15).','Quel problème concret Paul traite-t-il ?'],
['2 Corinthiens','2Co','Lettres','ville','Paul ouvre son cœur : la force de Dieu dans la faiblesse.','Quelle faiblesse puis-je cesser de cacher ?'],
['Galates','Ga','Lettres','champs','Libres en Christ : la foi, pas les œuvres de la loi, et le fruit de l’Esprit.','De quoi suis-je libre, et pour quoi ?'],
['Éphésiens','Ép','Lettres','ville','Un seul corps, un peuple réconcilié, une vie nouvelle.','Que dit ce texte de mon identité ?'],
['Philippiens','Ph','Lettres','aube','La joie, écrite depuis la prison.','D’où vient la joie de Paul ?'],
['Colossiens','Col','Lettres','ciel','Christ au-dessus de tout, et ce que cela change à la maison et au travail.','Qu’est-ce qui prend la première place chez moi ?'],
['1 Thessaloniciens','1Th','Lettres','aube','Encouragements à une jeune Église qui attend le retour du Christ.','Qui puis-je encourager aujourd’hui ?'],
['2 Thessaloniciens','2Th','Lettres','aube','Tenir bon et continuer à travailler, sans se laisser troubler.','Qu’est-ce qui me trouble inutilement ?'],
['1 Timothée','1Tm','Lettres','ville','Conseils à un jeune responsable d’Église.','Quel conseil vaut aussi pour moi ?'],
['2 Timothée','2Tm','Lettres','nuit','Comme un testament de Paul : garde le bon dépôt, reste fidèle.','Qu’ai-je reçu que je veux transmettre ?'],
['Tite','Tt','Lettres','mer','Mettre de l’ordre dans les Églises de Crète : une foi qui se voit.','Quelle bonne action m’attend ?'],
['Philémon','Phm','Lettres','ville','Une lettre personnelle : accueillir l’esclave Onésime comme un frère.','Qui dois-je accueillir autrement ?'],
['Hébreux','Hé','Lettres','ciel','Jésus, plus grand que les anges, Moïse et les prêtres. Le chapitre 11 déroule les témoins de la foi.','En quoi Jésus accomplit-il l’Ancien Testament ici ?'],
['Jacques','Jc','Lettres','champs','Une foi très pratique : la langue, l’argent, la patience.','Qu’est-ce que je sais déjà, sans le faire ?'],
['1 Pierre','1P','Lettres','aube','Garder l’espérance quand on souffre pour sa foi.','Comment répondre au mal par le bien ?'],
['2 Pierre','2P','Lettres','ciel','Grandir et se garder des faux enseignants.','Dans quoi ai-je besoin de grandir ?'],
['1 Jean','1Jn','Lettres','aube','Dieu est lumière, Dieu est amour : cela se vérifie dans la vie.','Comment aimer « en actions et avec vérité » ?'],
['2 Jean','2Jn','Lettres','aube','Un billet : marcher dans la vérité et dans l’amour.','Comment tenir ensemble vérité et amour ?'],
['3 Jean','3Jn','Lettres','mer','Un merci pour l’hospitalité de Gaïus.','À qui puis-je ouvrir ma porte ?'],
['Jude','Jd','Lettres','nuit','Combattre pour la foi, et avoir pitié de ceux qui doutent.','Comment aider quelqu’un qui doute ?'],
['Apocalypse','Ap','Apocalypse','ciel','Un langage d’images pour des chrétiens persécutés : l’Agneau a vaincu, Dieu fera toutes choses nouvelles. Les symboles viennent surtout de l’Ancien Testament.','Quelle espérance cette vision donne-t-elle à ceux qui souffrent ?']
];
const R=(b,s)=>s.split(',').flatMap(x=>{const[a,z]=x.split('-').map(Number);return Array.from({length:(z||a)-a+1},(_,i)=>[b,a+i])});
const L=(...bs)=>bs.flatMap(b=>MOTS[b-1].map((_,i)=>[b,i+1]));
const RECIT=()=>[[1,'1-4,6-9,11-12,15,17-18,21-22,24-25,27-29,32-33,37,39-50'],[2,'1-7,11-17,19-20,24,32-34,40'],[3,'16,19'],[4,'11,13-14,20-21'],[5,'5-6,8,28,30,34'],[6,'1-4,6,23-24'],[7,'2,4,6-7,13-16'],[8,'1-4'],[9,'1-3,8-10,13,15-18,20,24,28,31'],[10,'1,5-7,11-12,15,18'],[19,'1,8,19,22-23,27,32,51,63,103,110,139'],[11,'3,6,8,11-12,17-19,21'],[20,'1-4,31'],[21,'1,3,12'],[18,'1-3,19,38-42'],[12,'2,4-5'],[32,'1-4'],[30,'5'],[28,'1-3,11,14'],[12,'17'],[33,'5-6'],[23,'1,6,9,11,40,42-43,49,52-53,55,61'],[12,'22-23'],[24,'1,7,29,31,36'],[12,'25'],[25,'3'],[26,'1,34,36-37'],[27,'1-3,5-7,9'],[15,'1,3'],[17,'2,4,7-8'],[16,'1-2,8-9'],[29,'2'],[39,'3-4'],[42,'1-24'],[43,'1,3-4,6,8-11,13-17,20-21'],[44,'1-10,13,15-17,20,26-28'],[45,'1,3,5-6,8,12'],[46,'13,15'],[47,'4-5'],[48,'3,5'],[49,'1-2,4,6'],[50,'2-4'],[51,'1,3'],[52,'4'],[55,'3-4'],[58,'1,11-12'],[59,'1-3'],[60,'1'],[62,'1-4'],[66,'1-5,7,12,19-22']].flatMap(([b,s])=>R(b,s));
const CHRONO=()=>[R(1,'1-11'),L(18),R(1,'12-50'),L(2,3,4,5,6,7,8,9,10),L(22,20),L(11),L(21),R(12,'1-14'),L(32,30,28),R(12,'15-17'),L(23,33),R(12,'18-23'),L(34,36,35,24),R(12,'24-25'),L(25,31,26,27,13,14),R(15,'1-6'),L(37,38,17),R(15,'7-10'),L(16,39,29),L(42,41,40,43),R(44,'1-14'),L(59,48),R(44,'15-18'),L(52,53),R(44,'19-20'),L(46,47,45),R(44,'21-28'),L(51,57,49,50,54,56,60,58,55,61,65,62,63,64,66)].flat();
const PARCOURS={
 recit:{nom:'Le grand récit',fils:()=>[RECIT()],dit:'Les chapitres qui portent l’histoire, de la création à l’Apocalypse, avec Luc en entier. Pour voir l’ensemble avant les détails.'},
 nt:{nom:'Nouveau Testament et Psaumes',fils:()=>[L(...Array.from({length:27},(_,i)=>40+i)),L(19)],dit:'Jésus, les premières Églises et leurs lettres, avec des psaumes pour prier.'},
 bible:{nom:'Toute la Bible, en trois fils',fils:()=>[L(...Array.from({length:39},(_,i)=>i+1).filter(b=>b!=19&&b!=20)),L(...Array.from({length:27},(_,i)=>40+i)),L(19,20)],dit:'Ancien Testament, Nouveau Testament, et Psaumes ou Proverbes avancent ensemble. La variété aide à traverser les passages arides.'},
 chrono:{nom:'Toute la Bible, dans l’ordre des événements',fils:()=>[CHRONO(),L(19)],dit:'Les livres replacés au plus près de l’histoire, avec des psaumes en chemin. L’ordre est approximatif : plusieurs dates sont discutées.'}
};
const CONSEIL={90:'recit',182:'nt',365:'bible'};
function plan(cle,jours){ // répartit chaque fil au prorata des mots, pour des journées de longueur voisine
 const J=Array.from({length:jours},()=>[]);
 for(const f of PARCOURS[cle].fils()){const T=f.reduce((s,[b,c])=>s+mots(b,c),0);let k=0;for(const[b,c]of f){const m=mots(b,c);J[Math.min(jours-1,Math.floor((k+m/2)/T*jours))].push([b,c]);k+=m}}
 // aucun jour vide : on prend le dernier chapitre du jour le plus proche qui en a plusieurs
 for(let i=0;i<jours;i++)if(!J[i].length){let p=i-1;while(p>=0&&J[p].length<2)p--;if(p>=0){for(let q=p;q<i;q++)J[q+1].unshift(J[q].pop())}else{let n=i+1;while(J[n].length<2)n++;for(let q=n;q>i;q--)J[q-1].push(J[q].shift())}}
 return J}
const mots=(b,c)=>MOTS[b-1][c-1];
const VIDEOS={AT:'https://bibleproject.com/fr/videos/collections/panoramas-de-lancien-testament/',NT:'https://bibleproject.com/fr/videos/collections/panoramas-du-nouveau-testament/',LIRE:'https://bibleproject.com/fr/videos/collections/comment-lire-la-bible/',THEMES:'https://bibleproject.com/fr/videos/collections/themes-bibliques/',TORAH:'https://bibleproject.com/fr/videos/collections/torah/',LUC:'https://bibleproject.com/fr/videos/collections/luc-actes/'};
const chercheVideo=b=>'https://www.youtube.com/results?search_query='+encodeURIComponent('BibleProject français '+LIVRES[b-1][0]+' panorama');
