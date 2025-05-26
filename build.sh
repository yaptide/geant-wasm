source /workspaces/cpp/sources/emsdk-4.0.4/emsdk_env.sh

emcmake cmake -S geant4_wasm -B build_wasm \

emmake make -C build_wasm -j 8

cp build_wasm/geant4_wasm.js geant-web/public/geant4_wasm.js
