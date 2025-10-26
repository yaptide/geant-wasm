#include "GDML_ActionInitialization.hh"
#include "GDML_EventAction.hh"

using namespace gdml;

void ActionInitialization::Build() const {
    PrimaryGenerator *generator = new PrimaryGenerator;
    SetUserAction(generator);

    RunAction *runAction = new RunAction();
    SetUserAction(runAction);

    EventAction *eventAction = new EventAction(runAction);
    SetUserAction(eventAction);
}