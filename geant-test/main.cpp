#include <iostream>

#include <geant4.hpp>
#include <stdio.h>

void print(int n) {
    std::cout << "Progress: " << n << std::endl;
}

int main() {
    Geant4_setProgresFunc(reinterpret_cast<uint64_t>(&print));
    std::cout << Geant4_GDML() << std::endl;
}