source /workspaces/cpp/sources/emsdk-4.0.4/emsdk_env.sh

emcmake cmake -S wasm_lib -B build \

emmake make -C build

# cp build/geant4_wasm.wasm geant-web/public/geant4_wasm.wasm
# cp build/geant4_wasm.js geant-web/src/geant4_wasm.js
cp build/geant4_wasm.js geant-web/public/geant4_wasm.js
# cp build/geant4_wasm.d.ts geant-web/src/geant4_wasm.d.ts
