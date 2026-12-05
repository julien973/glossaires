# -*- coding: utf-8 -*-
# ASCENSEUR BINAIRE, moteur de depot v4 (L Atelier de la Comprehension, 05/12/2026).
# Garanties :
#  - identite git configuree AVANT tout travail (v4 : sans elle, le rapport d echec ne pouvait pas etre committe) ;
#  - aucun commit si le md5 du binaire reassemble ne correspond pas a DEPOSE.json ;
#  - aucune erreur si le manifeste a disparu (relance apres nettoyage = no-op) ;
#  - le commit de nettoyage porte [skip ci] pour ne pas redeclencher le workflow ;
#  - en cas d echec : RAPPORT.txt pousse dans le pipeline (best effort) + issue ouverte par le workflow.
# v3 : push en HEAD:main (checkout@v4 laisse un HEAD detache, git push seul echoue).
import json, base64, hashlib, os, subprocess, sys, traceback

MANIFEST = 'sources/pipeline-b64/DEPOSE.json'
REPORT = 'sources/pipeline-b64/RAPPORT.txt'

def sh(*args):
    r = subprocess.run(args, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError('ECHEC : ' + ' '.join(args) + '\n' + r.stdout + r.stderr)
    return r

def rapport(txt):
    try:
        with open(REPORT, 'w', encoding='utf-8') as f:
            f.write(txt)
        sh('git', 'add', '--', REPORT)
        sh('git', 'commit', '-m', 'ascenseur binaire : rapport (pas de depot, pipeline intact)')
        sh('git', 'push', 'origin', 'HEAD:main')
        print('RAPPORT POUSSE : ' + REPORT)
    except Exception as e:
        print('RAPPORT NON POUSSE : ' + str(e))

try:
    sh('git', 'config', 'user.name', 'atelier-ascenseur')
    sh('git', 'config', 'user.email', 'actions@users.noreply.github.com')
    if not os.path.exists(MANIFEST):
        print('manifeste absent : rien a deposer, sortie propre')
        sys.exit(0)
    with open(MANIFEST, encoding='utf-8') as f:
        d = json.load(f)
    target, expected = d['target'], d['md5']
    n, size = int(d['parts']), int(d['size'])
    buf = b''
    for i in range(n):
        with open('sources/pipeline-b64/part-%03d.b64' % i, 'rb') as f:
            buf += base64.b64decode(f.read())
    actual = hashlib.md5(buf).hexdigest()
    print('attendu :', expected)
    print('obtenu  :', actual)
    print('octets  :', len(buf), '(attendu %d)' % size)
    if actual != expected or len(buf) != size:
        raise RuntimeError('MD5 OU TAILLE DIFFERENTS : attendu %s / %d, obtenu %s / %d' % (expected, size, actual, len(buf)))
    os.makedirs(os.path.dirname(target), exist_ok=True)
    with open(target, 'wb') as f:
        f.write(buf)
    print('binaire ecrit :', target)
    sh('git', 'add', '--', target)
    sh('git', 'rm', '-r', '-q', '--ignore-unmatch', 'sources/pipeline-b64')
    msg = 'ascenseur binaire : depot EPUB (md5 %s) [skip ci]' % expected
    sh('git', 'commit', '-m', msg)
    sh('git', 'push', 'origin', 'HEAD:main')
    print('DEPOSE ET NETTOYE :', target)
except SystemExit:
    raise
except Exception as e:
    print('ERREUR :', e)
    rapport('ascenseur binaire, rapport d echec\n\n' + str(e) + '\n\n' + traceback.format_exc())
    sys.exit(1)