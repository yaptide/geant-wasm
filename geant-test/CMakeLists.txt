cmake_minimum_required(VERSION 3.22)

project(geant_test)

set(CMAKE_CXX_STANDARD 20)

add_executable(geant_test
    main.cpp
)

include_directories(${CMAKE_SOURCE_DIR}/geant4_wasm)
target_link_libraries(geant_test geant4_wasm)