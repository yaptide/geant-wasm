/* eslint-disable */

console.log("Geant worker started");

importScripts("/geant4_wasm.js");

Module.onRuntimeInitialized = () => {
    self.postMessage({
        type: "init",
        message: "Geant4 WebAssembly module initialized"
    });
};

self.onmessage = (event) => {
    switch (event.data.type) {
        case "runSimulation":
            try {
                const initResult = Module._Geant4_init();
                console.log("Initialization result:", initResult);

                const result = Module._Geant4_run();
                self.postMessage({
                    type: "result",
                    result: result
                });
            } catch (error) {
                self.postMessage({
                    type: "error",
                    message: error.message
                });
            }
            break;
        default:
            console.warn("Unknown message type:", event.data.type);
    }
}