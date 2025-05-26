cmake_minimum_required(VERSION 3.22)

project(geant4_wasm)

set (CMAKE_CXX_STANDARD 17)

file(GLOB sources ${PROJECT_SOURCE_DIR}/src/*.cc)
file(GLOB headers ${PROJECT_SOURCE_DIR}/include/*.hh)

if (DEFINED EMSCRIPTEN)
        set(EXPAT_INCLUDE_DIR "/workspaces/cpp/sources/expat-2.6.4/wasm/install/include")
        set(EXPAT_LIBRARY "/workspaces/cpp/sources/expat-2.6.4/wasm/install/lib/libexpat.a")
        set(Geant4_DIR "/workspaces/cpp/geant4/wasm/install/lib/cmake/Geant4")
        set(PTL_DIR "/workspaces/cpp/geant4/wasm/install/lib/cmake/Geant4/PTL")

        find_package(Geant4 REQUIRED ui_all)

        add_executable(geant4_wasm geant4.cpp geant4.hpp ${sources} ${headers})

        target_include_directories(geant4_wasm PRIVATE include)
        target_link_libraries(geant4_wasm PRIVATE ${Geant4_LIBRARIES})

        # target_link_options(geant4_wasm PRIVATE
        #         --emit-tsd "geant4_wasm.d.ts"
        # )
	set_target_properties(geant4_wasm PROPERTIES 
        LINK_FLAGS "-s WASM=1 -s MODULARIZE=1 -s EXPORT_NAME='GeantModule' -s TOTAL_MEMORY=270MB \
        --use-preload-cache \
        --pre-js ./setup_env.js \
        --preload-file /workspaces/cpp/geant4/datasets/G4EMLOW8.6.1@/data/G4EMLOW8.6.1 \
        --preload-file /workspaces/cpp/geant4/datasets/PhotonEvaporation6.1@/data/PhotonEvaporation6.1 \
        --preload-file /workspaces/cpp/geant4/datasets/G4NDL4.7.1@/data/G4NDL4.7.1 \
        --preload-file /workspaces/cpp/geant4/datasets/G4SAIDDATA2.0@/data/G4SAIDDATA2.0 \
        --preload-file /workspaces/cpp/geant4/datasets/G4ENSDFSTATE3.0@/data/G4ENSDFSTATE3.0 \
        --preload-file /workspaces/cpp/geant4/datasets/G4ENSDFSTATE3.0@/data/G4ENSDFSTATE3.0 \
        --preload-file /workspaces/cpp/geant4/datasets/G4PARTICLEXS4.1@/data/G4PARTICLEXS4.1 \
        -lembind")
        
else()
        set(EXPAT_INCLUDE_DIR "/workspaces/cpp/sources/expat-2.6.4/install/include")
        set(EXPAT_LIBRARY "/workspaces/cpp/sources/expat-2.6.4/install/lib/libexpat.so")

        find_package(Geant4 PATHS "/workspaces/cpp/geant4/install" REQUIRED ui_all)

	add_library(geant4_wasm geant4.cpp ${sources} ${headers})

        target_include_directories(geant4_wasm PRIVATE include)
        target_link_libraries(geant4_wasm PRIVATE ${Geant4_LIBRARIES})
endif()

file(GLOB SCRIPTS ${PROJECT_SOURCE_DIR}/scripts/*)

foreach(_script ${SCRIPTS})
        get_filename_component(_script ${_script} NAME)
        configure_file(
        ${PROJECT_SOURCE_DIR}/scripts/${_script}
        ${PROJECT_BINARY_DIR}/${_script}
        COPYONLY
        )
endforeach()