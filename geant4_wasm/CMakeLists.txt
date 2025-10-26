cmake_minimum_required(VERSION 3.22)
project(geant4_wasm_integration)

if (DEFINED EMSCRIPTEN)
        set(EXPAT_INCLUDE_DIR "/workspaces/cpp/sources/expat-2.6.4/wasm/install/include")
        set(EXPAT_LIBRARY "/workspaces/cpp/sources/expat-2.6.4/wasm/install/lib/libexpat.a")
        set(XercesC_INCLUDE_DIR "/workspaces/cpp/sources/xerces-c-3.3.0/wasm/install/include")
        set(XercesC_LIBRARY "/workspaces/cpp/sources/xerces-c-3.3.0/wasm/install/lib/libxerces-c-3.3.a")
        set(Geant4_DIR "/workspaces/cpp/geant4/wasm/install/lib/cmake/Geant4")
        set(PTL_DIR "/workspaces/cpp/geant4/wasm/install/lib/cmake/Geant4/PTL")
        set(LAZY_GENERATOR "/workspaces/geant-wasm/geant-web-application/utils/lazy_json_generator.py")
        set(DATASETS_SOURCE_DIR "/workspaces/cpp/geant4/datasets")

        set(DATASETS_LIST 
                "G4EMLOW8.6.1"
                "PhotonEvaporation6.1"
                "G4NDL4.7.1"
                "G4SAIDDATA2.0"
                "G4ENSDFSTATE3.0"
                "G4PARTICLEXS4.1"
        )
        set(EMSCRIPTEN_FILE_PACKAGER "$ENV{EMSDK}/upstream/emscripten/tools/file_packager.py")
else()
        set(EXPAT_INCLUDE_DIR "/workspaces/cpp/sources/expat-2.6.4/install/include")
        set(EXPAT_LIBRARY "/workspaces/cpp/sources/expat-2.6.4/install/lib/libexpat.so")
        set(XercesC_INCLUDE_DIR "/workspaces/cpp/sources/xerces-c-3.3.0/install/include")
        set(XercesC_LIBRARY "/workspaces/cpp/sources/xerces-c-3.3.0/install/lib/libxerces-c.so")
endif()

add_subdirectory(${CMAKE_CURRENT_SOURCE_DIR}/../geant-web-application ${CMAKE_CURRENT_BINARY_DIR}/geant-web-application)
