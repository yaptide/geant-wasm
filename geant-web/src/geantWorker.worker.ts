import MainModule from './geant4_wasm/geant4_wasm'
// import { initializeLazyFiles as initLazyG4EMLOW } from './geant4_wasm/lazy_files/load_G4EMLOW8.6.1';
// import { initializeLazyFiles as initLazyG4ENSDFSTATE } from './geant4_wasm/lazy_files/load_G4ENSDFSTATE3.0';
// import { initializeLazyFiles as initLazyG4NDL } from './geant4_wasm/lazy_files/load_G4NDL4.7.1';
// import { initializeLazyFiles as initLazyG4PARTICLEXS } from './geant4_wasm/lazy_files/load_G4PARTICLEXS4.1';
// import { initializeLazyFiles as initLazyG4SAIDDATA } from './geant4_wasm/lazy_files/load_G4SAIDDATA2.0';
// import { initializeLazyFiles as initLazyPhotoEvaporation } from './geant4_wasm/lazy_files/load_PhotonEvaporation6.1';

import  { default as initG4EMLOW }  from './geant4_wasm/preload/preload_G4EMLOW8.6.1';
import  { default as initG4ENSDFSTATE }  from './geant4_wasm/preload/preload_G4ENSDFSTATE3.0';
import  { default as initG4NDL }  from './geant4_wasm/preload/preload_G4NDL4.7.1';
import  { default as initG4PARTICLEXS }  from './geant4_wasm/preload/preload_G4PARTICLEXS4.1';
import  { default as initG4SAIDDATA }  from './geant4_wasm/preload/preload_G4SAIDDATA2.0';
import  { default as initPhotoEvaporation }  from './geant4_wasm/preload/preload_PhotonEvaporation6.1';

/* eslint-disable-next-line no-restricted-globals  */
var ctx: Worker = self as any; // TypeScript type assertion to treat self as a Worker

var preModule = {
    preRun: [    ],
    postRun: [],
    onRuntimeInitialized: function () {
        console.log("onRuntimeInitialized");
        postMessage({ type: 'init', data: "onRuntimeInitialized" });
    },
    print: (function () {

        return function (text: any) {
            if (arguments.length > 1) text = Array.prototype.slice.call(arguments).join(' ');

            // console.log(text);
            postMessage({ type: 'print', data: text });

        };
    })(),
    last: {
        time: Date.now(),
        text: ''
    },
    setStatus: function (text: string) {
        if (!preModule.last) preModule.last = { time: Date.now(), text: '' };
        if (text === preModule.last.text) return;
        var m = text.match(/([^(]+)\((\d+(\.\d+)?)\/(\d+)\)/);
        var now = Date.now();
        if (m && now - preModule.last.time < 30) return; // if this is a progress update, skip it if too soon
        preModule.last.time = now;
        preModule.last.text = text;
        postMessage({ type: 'status', data: text });
    },
    totalDependencies: 0,
    monitorRunDependencies: function (left: any) {
        this.totalDependencies = Math.max(this.totalDependencies, left);
        preModule.setStatus(left ? 'Preparing... (' + (this.totalDependencies - left) + '/' + this.totalDependencies + ')' : 'All downloads complete.');
    },
    locateFile: function (path: any, prefix: any) {
        console.warn("locateFile called with path: " + path + " and prefix: " + prefix);
        // if it's a mem init file, use a custom dir
        if (path.endsWith(".wasm")) return "/geant4_wasm/" + path;
        if (path.endsWith(".data")) {
            var endpath = "/geant4_wasm/data/" + path
            console.log("locateFile: returning endpath: " + endpath);
            return endpath; 
        }
        // otherwise, use the default, the prefix (JS file's dir) + the path
        return prefix + path;
        },
};

var mod = MainModule(preModule);
mod.then((module) => {
    const tClass = new module.TestClass(1, 2);

    console.log(tClass.testMethod());
    const vec = new module.vector_int();
    vec.push_back(1);
    vec.push_back(2);
    vec.push_back(3);
    
    console.log(tClass.complicatedFunction(vec));
});

ctx.onmessage = async (event: MessageEvent) => {
     switch (event.data.type) {
        case "loadDeps":
            const res = await mod.then(async (module) => {
                // module.FS_createPath('/', 'data', true, true);
                console.log("Initializing lazy files...");
                try {
                    initG4ENSDFSTATE(module);
                    initG4EMLOW(module);
                    initG4NDL(module);
                    initG4PARTICLEXS(module);
                    initG4SAIDDATA(module);
                    initPhotoEvaporation(module);


                    // module.FS_createPath('/data', 'G4EMLOW8.6.1', true, true);
                    // initLazyG4EMLOW(module.FS_createLazyFile, module.FS_createPath);

                    // module.FS_createPath('/data', 'G4ENSDFSTATE3.0', true, true);
                    // initLazyG4ENSDFSTATE(module.FS_createLazyFile, module.FS_createPath);

                    // module.FS_createPath('/data', 'G4NDL4.7.1', true, true);
                    // initLazyG4NDL(module.FS_createLazyFile, module.FS_createPath);

                    // module.FS_createPath('/data', 'G4PARTICLEXS4.1', true, true);
                    // initLazyG4PARTICLEXS(module.FS_createLazyFile, module.FS_createPath);

                    // module.FS_createPath('/data', 'G4SAIDDATA2.0', true, true);
                    // initLazyG4SAIDDATA(module.FS_createLazyFile, module.FS_createPath);
                    
                    // module.FS_createPath('/data', 'PhotonEvaporation6.1', true, true);
                    // initLazyPhotoEvaporation(module.FS_createLazyFile, module.FS_createPath);
                } catch (error: unknown) {
                    console.error("Error initializing lazy files:", (error as Error).message);
                }
                console.log("Lazy files initialized.");
            })
        break;
        case "runSimulation":
            try {
                console.log("Running simulation...");
                const initResult = await mod.then((module) => {
                    module.Geant4_init()
                });
                console.log("Initialization result:", initResult);

                const result = await mod.then((module) => module.Geant4_run());
                ctx.postMessage({
                    type: "result",
                    result: result
                });
            } catch (error: unknown) {
                ctx.postMessage({
                    type: "error",
                    message: (error as Error).message
                });
            }
            break;
        default:
            console.warn("Unknown message type:", event.data.type);
    }
}