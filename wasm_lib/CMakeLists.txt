cmake_minimum_required(VERSION 3.22)

project(geant4_wasm)

set (CMAKE_CXX_STANDARD 17)

if (DEFINED EMSCRIPTEN)
	add_executable(geant4_wasm geant4.cpp geant4.hpp)

        # target_link_options(geant4_wasm PRIVATE
        #         --emit-tsd "geant4_wasm.d.ts"
        # )
	set_target_properties(geant4_wasm PROPERTIES 
        LINK_FLAGS "-s SINGLE_FILE=1 -s TOTAL_MEMORY=270MB \
        --use-preload-cache \
        -lembind")
        
else()
	add_library(geant4_wasm SHARED geant4.cpp)
endif()