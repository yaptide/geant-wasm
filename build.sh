source /workspaces/cpp/sources/emsdk-4.0.4/emsdk_env.sh

emcmake cmake -S geant4_wasm -B build_wasm

emmake make -C build_wasm -j8

cp build_wasm/geant4_wasm.js geant-web/public/geant4_wasm.js
cp build_wasm/geant4_wasm.wasm geant-web/public/geant4_wasm.wasm
cp build_wasm/geant4_wasm.data geant-web/public/geant4_wasm.data