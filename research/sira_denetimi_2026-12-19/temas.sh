#!/bin/bash
# kullanım: temas.sh <id>   kesilmiş videodan 8 karelik şerit (2 satır x 4) çıkarır → scratchpad
cd /c/wamp64/www/bilmece
FF=node_modules/ffmpeg-static/ffmpeg.exe; S="C:/Users/tahab/AppData/Local/Temp/claude/s/236948852471/scratchpad"; id=$1
d=$("$FF" -i out/bolum_$id.mp4 2>&1 | grep Duration | sed 's/.*Duration: 00:00:\([0-9.]*\).*/\1/; s/.*Duration: 00:01:\([0-9.]*\).*/6\1/')
"$FF" -v error -y -i out/bolum_$id.mp4 -vf "fps=8/${d},scale=360:-1,tile=4x2" -frames:v 1 "$S/t_$id.png" && echo "$S/t_$id.png ($d sn)"
