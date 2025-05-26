#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#else
#define EMSCRIPTEN_KEEPALIVE
#endif

#include "geant4.hpp"

#include <iostream>

#include "G4RunManagerFactory.hh"
#include "G4UImanager.hh"

#include "DetectorConstruction.hh"
#include "ActionInitialization.hh"

#include "QBBC.hh"

extern "C" EMSCRIPTEN_KEEPALIVE int Geant4_init() {
    auto runManager = G4RunManagerFactory::CreateRunManager(G4RunManagerType::Default);

    runManager->SetUserInitialization(new B1::DetectorConstruction());
    auto physicsList = new QBBC();
    runManager->SetUserInitialization(physicsList);
    runManager->SetUserInitialization(new B1::ActionInitialization());
    
    runManager->Initialize();

    // get the pointer to the UI manager and set verbosities
    G4UImanager* UI = G4UImanager::GetUIpointer();
    UI->ApplyCommand("/run/verbose 1");
    UI->ApplyCommand("/event/verbose 1");
    UI->ApplyCommand("/tracking/verbose 1");

    // start a run
    int numberOfEvent = 3;
    runManager->BeamOn(numberOfEvent);

    // job termination
    delete runManager;

    return 0;
}

extern "C" EMSCRIPTEN_KEEPALIVE int Geant4_run() {
    std::cout << " Hello run \n";

    return -2;
}