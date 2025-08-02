#ifdef __EMSCRIPTEN__
#include <emscripten/bind.h>
#endif

#include "geant4.hpp"

#include <iostream>

#include "G4RunManagerFactory.hh"
#include "G4UImanager.hh"

#include "DetectorConstruction.hh"
#include "ActionInitialization.hh"

#include "QBBC.hh"

int Geant4_init() {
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
    // delete physicsList;
    delete runManager;

    return 0;
}

int Geant4_run() {
    std::cout << " Hello run \n";

    return -2;
}

#ifdef __EMSCRIPTEN__
EMSCRIPTEN_BINDINGS(my_module) {
    emscripten::function("Geant4_init", &Geant4_init);
    emscripten::function("Geant4_run", &Geant4_run);

}
#endif
