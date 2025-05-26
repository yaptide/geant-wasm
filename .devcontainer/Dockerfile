FROM mcr.microsoft.com/vscode/devcontainers/cpp:ubuntu-24.04

SHELL [ "/bin/bash", "-c" ]

RUN apt-get update && apt-get install -y autoconf libtool build-essential

RUN curl --silent --location https://deb.nodesource.com/setup_22.x | bash -
RUN apt-get install -y nodejs
RUN npm -v

WORKDIR /workspaces/cpp/sources/

RUN wget -c https://github.com/emscripten-core/emsdk/archive/refs/tags/4.0.4.tar.gz -O - | tar -xz
WORKDIR /workspaces/cpp/sources/emsdk-4.0.4
RUN ./emsdk install 4.0.4
RUN npm install -g typescript
RUN ./emsdk activate 4.0.4