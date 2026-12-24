#!/bin/bash
# kullanım: ses_render.sh <id>...   ses (tts → kırp → kelime → miks) + render → kesim → kapılar
cd /c/wamp64/www/bilmece
for id in "$@"; do
  echo "=== $id $(date -u +%T)"
  py -3.14 tools/voice_tts.py bolumler/$id.json 2>&1 | grep -v "tamam$" | tail -4
  py -3.13 tools/voice_trim.py bolumler/$id.json 2>&1 | tail -3
  py -3.13 tools/voice_words.py bolumler/$id.json 2>&1 | grep -E "^not|Defne|Hanım" | cut -c1-260
  node tools/ses.mjs bolumler/$id.json 2>&1 | tail -1
  node tools/render.mjs "$id" --j 5 2>&1 | tail -1
  node tools/cevapsiz.mjs "$id" 2>&1 | tail -1
  node tools/kapi.mjs "$id" 2>&1 | grep -E "✅|❌|⚠️"
done
echo "=== BİTTİ $(date -u +%T)"
