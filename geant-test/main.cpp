#include <iostream>

#include <geant4.hpp>
#include <stdio.h>

void print(int n) {
    std::cout << "Progress: " << n << std::endl;
}

int main(int argc, char** argv) {
    if (argc != 2){
        std::cout << "Invalid use!" << std::endl;
        return -1;
    }

    Geant4SetProgressFunction(reinterpret_cast<uint64_t>(&print));
    std::cout << Geant4GDMRun("/workspaces/geant-wasm/inputs/geom.gdml", argv[1]) << std::endl;
}