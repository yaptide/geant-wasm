import React from 'react';
import logo from './logo.svg';
import './App.css';

let worker: Worker;

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <button onClick={load}>Load</button>
        <button onClick={loadDeps}>LoadDeps</button>
        <button onClick={start}>Start</button>
      </header>
    </div>
  );
}

async function load() {
  const _worker = new Worker(new URL('./geantWorker.worker.ts', import.meta.url));

  _worker.onmessage = (event) => {
    switch (event.data.type) {
      case 'init':
        console.log('Worker initialized:', event.data.data);
        break;
      case 'result':
        console.log('Result:', event.data.result);
        // _worker.terminate();
        break;
      case 'print':
        console.log('Print:', event.data.data);
        break;
      case 'status':
        console.log('Status:', event.data.data);
        break;
      default:
        console.error('Unknown message type:', event.data.type, event.data);
    }
  };

  worker = _worker;
}

async function loadDeps() {
  if (!worker) {
    console.error('Worker is not initialized. Please load the worker first.');
    return;
  }
  worker.postMessage({ type: 'loadDeps' });
}

async function start() {
  if (!worker) {
    console.error('Worker is not initialized. Please load the worker first.');
    return;
  }
  worker.postMessage({ type: 'runSimulation' });
}

export default App;
