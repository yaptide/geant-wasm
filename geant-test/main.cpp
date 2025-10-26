#include <iostream>

#include <geant4.hpp>
#include <stdio.h>

void print(int n) {
    std::cout << "Progress: " << n << std::endl;
}

int main() {
    Geant4SetProgressFunction(reinterpret_cast<uint64_t>(&print));
    std::cout << Geant4GDMRun("/workspaces/geant-wasm/inputs/geom.gdml", "/workspaces/geant-wasm/inputs/init.mac") << std::endl;
}