# -*- coding: utf-8 -*-
# Canal de secours de l ascenseur binaire : si le depot echoue, on ouvre une issue
# avec le journal du moteur. Le runner a acces au reseau, donc ce canal ne depend
# pas de l etat du push git.
import os, subprocess, json

LOG = 'sources/pipeline-b64/LOG.txt'
body = 'Echec du depot EPUB par l ascenseur binaire.\n\n'
if os.path.exists(LOG):
    lines = open(LOG, encoding='utf-8', errors='replace').read().splitlines()
    body += 'Sortie du moteur (80 dernieres lignes) :\n\n```\n' + '\n'.join(lines[-80:]) + '\n```\n'
else:
    body += 'LOG.txt absent : le moteur n a pas tourne ou n a rien ecrit.\n'
body += '\nsha: ' + os.environ.get('GITHUB_SHA', '?')
body += '\nrun: ' + os.environ.get('GITHUB_RUN_ID', '?')
tok = os.environ.get('GITHUB_TOKEN', '')
payload = json.dumps({'title': 'ASCENSEUR BINAIRE : echec du depot EPUB', 'body': body})
r = subprocess.run(['curl', '-s', '-X', 'POST',
    '-H', 'Authorization: Bearer ' + tok,
    '-H', 'Accept: application/vnd.github+json',
    'https://api.github.com/repos/julien973/glossaires/issues',
    '-d', payload], capture_output=True, text=True)
print('issue curl rc=' + str(r.returncode))
print(r.stdout[:400])