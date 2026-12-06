#!/bin/bash
# Kullanım: bash birlestir.sh <bölüm klasörü> <çıktı.mp4>   (render.cjs sonrası)
set -e; D="$1"; OUT="$2"; M="$(cd "$(dirname "$0")" && pwd)"
T=$(python3 -c "import json;w=json.load(open('$M/src/kelimeler.json'));print(round(w[-1]['e']+0.6,3))")
MS=$(python3 -c "print(int($T*1000))")
ffmpeg -y -v error -framerate 30 -i "$M/output/project/%06d.png" -t $T -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -r 30 "$D/mc_gorsel.mp4"
ffmpeg -y -v error -loop 1 -framerate 30 -i "$D/kapanis_yatay.png" -vf "scale=1920:1080,format=yuv420p,fade=t=in:st=0:d=0.4:color=0xF5EFE4" -t 5.2 -c:v libx264 -preset veryfast -crf 17 -r 30 "$D/mc_kapanis.mp4"
printf "file 'mc_gorsel.mp4'\nfile 'mc_kapanis.mp4'\n" > "$D/mc_liste.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$D/mc_liste.txt" -c copy "$D/mc_video.mp4"
ffmpeg -y -v error -i "$D/mc_video.mp4" -i "$D/ses_v2.mp3" -i "$D/kapanis_sesi.mp3" -filter_complex "[2:a]adelay=$MS|$MS[o];[1:a][o]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
