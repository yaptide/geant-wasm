/* eslint-disable */

self.dependecyArray = new Set();

self.onmessage = (event) => {
    switch (event.data.type) {
        case "runSimulation":
            try {
                const initResult = mod.then((module) => module._Geant4_init());
                console.log("Initialization result:", initResult);

                const result = mod.then((module) => module._Geant4_run());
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

console.log("Geant worker started");


var preModule = {
    preRun: [function () {

    }],
    postRun: [],
    onRuntimeInitialized: function () {
        console.log("onRuntimeInitialized");
        postMessage({ type: 'event', data: "onRuntimeInitialized" });
    },
    print: (function () {

        return function (text) {
            if (arguments.length > 1) text = Array.prototype.slice.call(arguments).join(' ');

            // console.log(text);
            postMessage({ type: 'print', data: text });

        };
    })(),

    setStatus: function (text) {
        if (!preModule.setStatus.last) preModule.setStatus.last = { time: Date.now(), text: '' };
        if (text === preModule.setStatus.last.text) return;
        var m = text.match(/([^(]+)\((\d+(\.\d+)?)\/(\d+)\)/);
        var now = Date.now();
        if (m && now - preModule.setStatus.last.time < 30) return; // if this is a progress update, skip it if too soon
        preModule.setStatus.last.time = now;
        preModule.setStatus.last.text = text;
        postMessage({ type: 'status', data: text });
    },
    totalDependencies: 0,
    monitorRunDependencies: function (left) {
        this.totalDependencies = Math.max(this.totalDependencies, left);
        preModule.setStatus(left ? 'Preparing... (' + (this.totalDependencies - left) + '/' + this.totalDependencies + ')' : 'All downloads complete.');
    },
    locateFile: function (path, prefix) {
        console.warn("locateFile called with path: " + path + " and prefix: " + prefix);
        // if it's a mem init file, use a custom dir
        if (path.endsWith(".wasm") || path.endsWith(".data")) return "/" + path;
        // otherwise, use the default, the prefix (JS file's dir) + the path
        return prefix + path;
        },
};

importScripts("/geant4_wasm.js");

preModule.setStatus('Downloading...');
var mod = GeantModule(preModule);