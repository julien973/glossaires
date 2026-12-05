# -*- coding: utf-8 -*-
# ASCENSEUR BINAIRE, moteur de depot (L Atelier de la Comprehension, 05/12/2026).
# Appele par .github/workflows/ascenseur-binaire.yml. Garanties :
#  - aucun commit si le md5 du binaire reassemble ne correspond pas a DEPOSE.json ;
#  - aucune erreur si le manifeste a disparu (relance apres nettoyage = no-op) ;
#  - le commit de nettoyage porte [skip ci] pour ne pas redeclencher le workflow.
import json, base64, hashlib, os, subprocess, sys

MANIFEST = 'sources/pipeline-b64/DEPOSE.json'

if not os.path.exists(MANIFEST):
    print('manifeste absent : rien a deposer, sortie propre')
    sys.exit(0)

with open(MANIFEST, encoding='utf-8') as f:
    d = json.load(f)
target = d['target']
expected = d['md5']
n = int(d['parts'])
size = int(d['size'])

buf = b''
for i in range(n):
    path = 'sources/pipeline-b64/part-%03d.b64' % i
    with open(path, 'rb') as f:
        buf += base64.b64decode(f.read())
actual = hashlib.md5(buf).hexdigest()
print('attendu  :', expected)
print('obtenu   :', actual)
print('octets   :', len(buf), '(attendu %d)' % size)
if actual != expected or len(buf) != size:
    print('MD5 OU TAILLE DIFFERENTS : aucun commit, le pipeline reste en place')
    sys.exit(1)
os.makedirs(os.path.dirname(target), exist_ok=True)
with open(target, 'wb') as f:
    f.write(buf)
print('binaire ecrit :', target)

def sh(*args):
    r = subprocess.run(args, capture_output=True, text=True)
    if r.returncode != 0:
        print('ECHEC :', ' '.join(args))
        print(r.stdout)
        print(r.stderr)
        sys.exit(1)
sh('git', 'config', 'user.name', 'atelier-ascenseur')
sh('git', 'config', 'user.email', 'actions@users.noreply.github.com')
sh('git', 'add', '--', target)
sh('git', 'rm', '-r', '-q', '--ignore-unmatch', 'sources/pipeline-b64')
msg = 'ascenseur binaire : depot EPUB (md5 %s) [skip ci]' % expected
sh('git', 'commit', '-m', msg)
sh('git', 'push')
print('DEPOSE ET NETTOYE :', target)