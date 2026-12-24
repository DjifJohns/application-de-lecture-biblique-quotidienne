import json,re
import os; S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
L="""Eternel Egypte Egyptien Egyptiens Egyptienne Egyptiennes Ephraïm Ephraïmite Ephraïmites Ezéchias Edom Edomite Edomites Elie Esaü Elisée Ecoute Ecoutez Ecoutons Evangile Eléazar Eglise Eglises Esaïe Eli Ecriture Ecritures Elam Elamites Ethiopie Ethiopien Ethiopiens Ethiopienne Eden Etant Ephèse Ephésien Ephésiens Ecris Ecrivez Eliézer Eliphaz Eglon Eliakim Etends Etendez Eloigne Eloignez Elihu Elève Elevez Elevé Etienne Elisabeth Ehud Eve Ezéchiel Etablis Etablissez Etabli Epée Epouvantés Eprouve Eprouvez Evite Evitez Egaré Etat Etaient Etait Epargne Epargnez Echappe Echappez Eveille Eveillez Etranger Etrangers Epouse Epoux Ecarte Ecartez Elu Elus Eclate Eclatez Etonnés Etonnez Etudie Epaphras Eraste Epaphrodite Epicuriens Egal Ephod Elever Eternellement Egorgeant Egorgera Evodie Elevons Elèves Elargis Elargit Ecrase Eloignent Eloignées Etranglait Epouvante Equipez Enée Elymas Emu""".split()
C=re.compile(r'\b('+'|'.join(L)+r')\b')
def clean(t):
    t=t.replace("''","’").replace("'","’").replace('\xa0',' ').replace('"','')
    t=re.sub(r'\s+',' ',t).strip()
    t=C.sub(lambda m:'É'+m[1][1:],t); t=re.sub(r'\bEtes\b','Êtes',t); t=re.sub(r"\bEtre(s?)\b",r"Être\1",t)
    t=re.sub(r'(?i)\b(c|s|ch|m|n|v|b|ran?c|man)?oe(ur|urs|uvre|uvres|il|ils|u|ux|ud|uds|uf|ufs)\b',lambda m:(m[1] or '')+('Œ' if m[0][len(m[1] or '')]=='O' else 'œ')+m[2],t)
    t=re.sub(r'\bA (?=\w)','À ',t); t=re.sub(r'\bO (?=\w)','Ô ',t)
    t=re.sub(r'(^|\s)-\s*Pause\.',r'\1– Pause.',t); t=re.sub(r'(^|\s)-(?=\w)',r'\1– ',t)
    t=re.sub(r'\s-$','',t)
    return re.sub(r'\s*([;:!?])','\u202f\\1',t)
d=json.load(open(S+'dl/lsg.json'));W=[]
for i,b in enumerate(d['books']):
    t=[[clean(v['text']) for v in c['verses']] for c in b['chapters']]
    json.dump(t,open(S+f'app/bible/{i+1}.json','w'),ensure_ascii=False,separators=(',',':'))
    W.append([sum(len(v.split()) for v in c) for c in t])
json.dump(W,open(S+'dl/mots.json','w'),separators=(',',':'))
open(S+'app/mots.js','w').write('const MOTS='+json.dumps(W,separators=(',',':'))+';\n')
