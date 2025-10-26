#include "EventAction.hh"

#include "RunAction.hh"

namespace B1
{

EventAction::EventAction(RunAction* runAction) : fRunAction(runAction) {}

void EventAction::BeginOfEventAction(const G4Event* event)
{
  G4cout << "AAAAA " << event->GetEventID() << G4endl;
  fEdep = 0.;
}

void EventAction::EndOfEventAction(const G4Event*)
{
  // accumulate statistics in run action
  fRunAction->AddEdep(fEdep);
}

}  // namespace B1