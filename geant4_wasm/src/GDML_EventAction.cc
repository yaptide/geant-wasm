#include "GDML_EventAction.hh"
#include "GDML_RunAction.hh"

using namespace gdml;
extern void (*raportProgress)(int);


EventAction::EventAction(RunAction* runAction) : fRunAction(runAction) {}

void EventAction::BeginOfEventAction(const G4Event* event)
{
  if (event->GetEventID() % 100 == 0 && raportProgress)
    raportProgress(event->GetEventID());
}


void EventAction::EndOfEventAction(const G4Event*)
{
}