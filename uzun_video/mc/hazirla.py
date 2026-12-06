"""Kullanım: python3 hazirla.py <bölüm klasörü>  (senaryo_v2.txt, kelimeler_v2.json, ses_v2.mp3, rozet.png olmalı)
mc/public ve mc/src/kelimeler.json'u hazırlar; bölümün bolum.tsx'ini mc/src/bolum.tsx olarak kopyalar."""
import json, re, sys, os, shutil
D = sys.argv[1]; M = os.path.dirname(os.path.abspath(__file__))
raw = open(os.path.join(D, 'senaryo_v2.txt'), encoding='utf-8').read().strip()
paras = [re.sub(r'\[[^\]]*\] ?', '', p).split() for p in raw.split('\n\n')]
w = [x for x in json.load(open(os.path.join(D, 'kelimeler_v2.json'))) if not x['text'].startswith('[')]
assert len(w) == sum(map(len, paras)), (len(w), sum(map(len, paras)))
out = []; i = 0
for pi, p in enumerate(paras):
    for tok in p:
        out.append({'t': tok, 's': round(w[i]['start'], 3), 'e': round(w[i]['end'], 3), 'p': pi}); i += 1
json.dump(out, open(os.path.join(M, 'src', 'kelimeler.json'), 'w'), ensure_ascii=False)
pub = os.path.join(M, 'public'); os.makedirs(pub, exist_ok=True)
shutil.copy(os.path.join(D, 'ses_v2.mp3'), os.path.join(pub, 'ses.mp3'))
shutil.copy(os.path.join(D, 'rozet.png'), os.path.join(pub, 'rozet.png'))
for f in ['Caladea-Bold.ttf', 'Caladea-BoldItalic.ttf', 'Caladea-Italic.ttf']:
    shutil.copy('/usr/share/fonts/truetype/crosextra/' + f, pub)
for f in ['Inter-ExtraBold.otf', 'Inter-SemiBold.otf', 'Inter-Black.otf']:
    shutil.copy('/usr/share/fonts/opentype/inter/' + f, pub)
if os.path.exists(os.path.join(D, 'bolum.tsx')):
    shutil.copy(os.path.join(D, 'bolum.tsx'), os.path.join(M, 'src', 'bolum.tsx'))
print('paragraf', len(paras), 'kelime', len(out), 'süre', out[-1]['e'])
for pi, p in enumerate(paras):
    print(pi, ' '.join(p)[:110])
