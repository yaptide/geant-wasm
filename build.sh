source $EMSDK_PATH/emsdk_env.sh

emcmake cmake -S geant4_wasm -B build_wasm

emmake make -C build_wasm -j8

mkdir -p geant-web/src/geant4_wasm/
mkdir -p geant-web/src/geant4_wasm/preload
mkdir -p geant-web/public/geant4_wasm
mkdir -p geant-web/public/geant4_wasm/data
mkdir -p geant-web/public/geant4_wasm/lazy_files_jsons

cp build_wasm/geant-web-application/geant4_wasm.js geant-web/src/geant4_wasm/geant4_wasm.js
cp build_wasm/geant-web-application/geant4_wasm.d.ts geant-web/src/geant4_wasm/geant4_wasm.d.ts
cp -a build_wasm/geant-web-application/js/*.js geant-web/src/geant4_wasm/preload/

cp build_wasm/geant-web-application/geant4_wasm.wasm geant-web/public/geant4_wasm/geant4_wasm.wasm
cp -a build_wasm/geant-web-application/data/. geant-web/public/geant4_wasm/data/
cp -a build_wasm/geant-web-application/js/*.metadata geant-web/public/geant4_wasm/data/

cp -au build_wasm/geant-web-application/lazy_files/. geant-web/public/geant4_wasm/lazy_files_jsons/
cp -au /workspaces/cpp/geant4/datasets/. /workspaces/geant-wasm/geant-web/public/geant4_wasm/data/