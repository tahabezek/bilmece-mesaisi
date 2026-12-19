#!/bin/bash
# kullanım: render.sh <id>...   her bölüm: render → cevapsız kesim → kapılar; çıktı log'a
cd /c/wamp64/www/bilmece
for id in "$@"; do
  echo "=== $id $(date -u +%T)"
  node tools/render.mjs "$id" --j 5 2>&1 | tail -1
  node tools/cevapsiz.mjs "$id" 2>&1 | tail -1
  node tools/kapi.mjs "$id" 2>&1 | grep -E "✅|❌|⚠️"
done
echo "=== BİTTİ $(date -u +%T)"
