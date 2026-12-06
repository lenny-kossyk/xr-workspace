#!/bin/bash
# Baut die Seite nach docs/ (GitHub Pages: Branch main, Ordner /docs)
set -e
cd "$(dirname "$0")"
OUT=docs
mkdir -p $OUT/audio
npx esbuild src/main.js --bundle --format=esm --platform=browser --target=es2022 --minify \
  --outfile=$OUT/app.js --external:module --external:fs --external:path --external:url --external:worker_threads
cp node_modules/@mujoco/mujoco/mujoco.wasm $OUT/
cp index.html $OUT/
(cd $OUT/models/so101 && python3 -c "import json,os; fs=['scene_vr.xml','so101.xml']+['assets/'+f for f in sorted(os.listdir('assets'))]; json.dump({'files':fs}, open('manifest.json','w'))")
touch $OUT/.nojekyll
du -sh $OUT
