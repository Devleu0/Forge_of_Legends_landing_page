#!/usr/bin/env bash
# 원본 GIF(960x540) → 웹용 mp4 + 포스터 jpg 로 변환한다.
# 사용: scripts/optimize-media.sh <gif 폴더>
set -euo pipefail
SRC="${1:?GIF 폴더 경로를 넘겨 주세요}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/assets"
mkdir -p "$OUT/media" "$OUT/posters"
for f in "$SRC"/*.gif; do
  n="$(basename "$f" .gif)"
  ffmpeg -y -loglevel error -i "$f" -movflags +faststart -pix_fmt yuv420p \
    -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 30 -preset slow -an "$OUT/media/$n.mp4"
  ffmpeg -y -loglevel error -i "$f" -vf "select=eq(n\,10)" -frames:v 1 -q:v 4 "$OUT/posters/$n.jpg"
  echo "ok $n"
done
