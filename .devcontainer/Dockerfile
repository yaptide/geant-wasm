FROM mcr.microsoft.com/vscode/devcontainers/cpp:ubuntu-24.04 AS base

ARG NUM_THREADS=8

SHELL [ "/bin/bash", "-c" ]

USER root
RUN apt-get update && apt-get install -y autoconf libtool build-essential curl libcurl4-openssl-dev lsb-release software-properties-common gnupg

# Setup node.js
RUN curl --silent --location https://deb.nodesource.com/setup_22.x | bash -
RUN apt-get install -y nodejs
RUN npm -v

# install clang 20
RUN wget -qO- https://apt.llvm.org/llvm.sh | bash -s -- 20

USER vscode
# configure global npm repository
WORKDIR /workspaces/
RUN mkdir -p /workspaces/.npm-global/lib
RUN npm config set prefix /workspaces/.npm-global
ENV PATH="/workspaces/.npm-global/bin:${PATH}"

# add clang to path
ENV PATH="/usr/lib/llvm-20/bin:${PATH}"
ENV CC=clang
ENV CXX=clang++

FROM base AS download_geant4_datasets
# download geant4 datasets
WORKDIR /workspaces/cpp/geant4
RUN mkdir datasets

WORKDIR /workspaces/cpp/geant4/datasets
RUN wget -c https://cern.ch/geant4-data/datasets/G4NDL.4.7.1.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4EMLOW.8.6.1.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4PhotonEvaporation.6.1.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4RadioactiveDecay.6.1.2.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4PARTICLEXS.4.1.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4PII.1.3.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4RealSurface.2.2.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4SAIDDATA.2.0.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4ABLA.3.3.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4INCL.1.2.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4ENSDFSTATE.3.0.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4CHANNELING.1.0.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4TENDL.1.4.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4NUDEXLIB.1.0.tar.gz -O - | tar -xz
RUN wget -c https://cern.ch/geant4-data/datasets/G4URRPT.1.1.tar.gz -O - | tar -xz

FROM download_geant4_datasets AS download_tools
# Download and extract cpp sources
WORKDIR /workspaces/cpp/sources/

ARG EMSDK_VERSION=4.0.13
ENV EMSDK_PATH=/workspaces/cpp/sources/emsdk-${EMSDK_VERSION}

RUN wget -c https://github.com/emscripten-core/emsdk/archive/refs/tags/${EMSDK_VERSION}.tar.gz -O - | tar -xz
RUN wget -c https://github.com/libexpat/libexpat/releases/download/R_2_6_4/expat-2.6.4.tar.gz -O - | tar -xz
RUN wget -c https://dlcdn.apache.org/xerces/c/3/sources/xerces-c-3.3.0.tar.gz -O - | tar -xz
RUN wget -c https://gitlab.cern.ch/geant4/geant4/-/archive/v11.3.2/geant4-v11.3.2.tar.gz -O - | tar -xz

FROM download_tools AS build_native_deps

# Setup xerces-c library (native)
WORKDIR /workspaces/cpp/sources/xerces-c-3.3.0
RUN mkdir -p {build, install}
WORKDIR /workspaces/cpp/sources/xerces-c-3.3.0/build

RUN cmake \
    -Dnetwork-accessor=socket \
    -DCMAKE_BUILD_TYPE=Release \
    -DCMAKE_INSTALL_PREFIX=../install \
    ../
RUN make -j${NUM_THREADS}
RUN make install

# Setup expat library (native)
WORKDIR /workspaces/cpp/sources/expat-2.6.4
RUN mkdir install
RUN ./configure --prefix=$(pwd)/install
RUN make -j${NUM_THREADS}
RUN make install

# Setup geant4 library (native)
WORKDIR /workspaces/cpp/geant4
RUN mkdir -p {build,install}
WORKDIR /workspaces/cpp/geant4/build

FROM build_native_deps AS build_native_geant

RUN cmake \
    -DCMAKE_INSTALL_PREFIX=../install \
    -DGEANT4_USE_SYSTEM_EXPAT=ON \
    -DCMAKE_PREFIX_PATH=../../sources/xerces-c-3.3.0/install \
    -DEXPAT_INCLUDE_DIR=../../sources/expat-2.6.4/install/include \
    -DEXPAT_LIBRARY=../../sources/expat-2.6.4/install/ \
    -DBUILD_STATIC_LIBS=ON \
    -DGEANT4_BUILD_STORE_TRAJECTORY=OFF \
    -DBUILD_SHARED_LIBS=OFF \
    -DGEANT4_BUILD_MULTITHREADED=OFF \
    -DGEANT4_BUILD_BUILTIN_BACKTRACE=OFF \
    -DGEANT4_INSTALL_DATA=OFF \
    -DGEANT4_USE_GDML=ON \
    ../../sources/geant4-v11.3.2

RUN make -j${NUM_THREADS}
RUN make install
RUN ln -s /workspaces/cpp/geant4/datasets /workspaces/cpp/geant4/install/share/Geant4/data

FROM build_native_geant AS build_wasm_deps

# Setup emscripten
WORKDIR ${EMSDK_PATH}
RUN ./emsdk install ${EMSDK_VERSION}
RUN source ~/.profile && npm install -g typescript
RUN ./emsdk activate ${EMSDK_VERSION}

# Setup xerces-c library (wasm)
WORKDIR /workspaces/cpp/sources/xerces-c-3.3.0
RUN mkdir -p wasm/{build, install}
WORKDIR /workspaces/cpp/sources/xerces-c-3.3.0/wasm/build

RUN source ${EMSDK_PATH}/emsdk_env.sh && emcmake cmake \
    -Dnetwork-accessor=socket \
    -DCMAKE_BUILD_TYPE=Release \
    -DCMAKE_INSTALL_PREFIX=../install \
    ../../
RUN source ${EMSDK_PATH}/emsdk_env.sh && emmake make -j${NUM_THREADS}
RUN make install

# Setup expat library (wasm)
RUN mkdir -p wasm/{build,install}
WORKDIR /workspaces/cpp/sources/expat-2.6.4/wasm/build
RUN source ${EMSDK_PATH}/emsdk_env.sh && emcmake cmake -DCMAKE_INSTALL_PREFIX=../install ../..
RUN source ${EMSDK_PATH}/emsdk_env.sh && emmake make -j ${NUM_THREADS}
RUN source ${EMSDK_PATH}/emsdk_env.sh && emmake make install

FROM build_wasm_deps AS build_wasm_geant

# Setup geant4 library (wasm)
WORKDIR /workspaces/cpp/geant4
RUN mkdir -p wasm/{build,install}
WORKDIR /workspaces/cpp/geant4/wasm/build

RUN source ${EMSDK_PATH}/emsdk_env.sh && emcmake cmake \
    -DCMAKE_INSTALL_PREFIX=../install \
    -DGEANT4_USE_SYSTEM_EXPAT=ON \
    -DXercesC_INCLUDE_DIR=/workspaces/cpp/sources/xerces-c-3.3.0/wasm/install/include \
    -DXercesC_LIBRARY=/workspaces/cpp/sources/xerces-c-3.3.0/wasm/install \
    -DEXPAT_INCLUDE_DIR=../../../sources/expat-2.6.4/wasm/install/include \
    -DEXPAT_LIBRARY=../../../sources/expat-2.6.4/wasm/install/ \
    -DBUILD_STATIC_LIBS=ON \
    -DGEANT4_BUILD_STORE_TRAJECTORY=OFF \
    -DBUILD_SHARED_LIBS=OFF \
    -DGEANT4_BUILD_MULTITHREADED=OFF \
    -DGEANT4_BUILD_BUILTIN_BACKTRACE=OFF \
    -DGEANT4_INSTALL_DATA=OFF \
    -DGEANT4_USE_GDML=ON \
    ../../../sources/geant4-v11.3.2

RUN source ${EMSDK_PATH}/emsdk_env.sh && emmake make -j${NUM_THREADS}
RUN make install
RUN ln -s /workspaces/cpp/geant4/datasets /workspaces/cpp/geant4/wasm/install/share/Geant4/data
