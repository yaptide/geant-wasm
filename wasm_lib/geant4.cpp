#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#else
#define EMSCRIPTEN_KEEPALIVE
#endif

#include "geant4.hpp"

#include <iostream>

extern "C" EMSCRIPTEN_KEEPALIVE int Geant4_init() {
    std::cout << " Hello init  aaaaaaa\n";
    return -1;
}

extern "C" EMSCRIPTEN_KEEPALIVE int Geant4_run() {
    std::cout << " Hello run \n";

    return -2;
}

extern "C" EMSCRIPTEN_KEEPALIVE int Geant4_as() {
        std::cout << " Hello as \n";

    return -3;
}