#!/bin/bash

cmake . -B build
cmake --build build --target geant_test

N_RUNS=5
INPUTS=(
    inputs/init1k.mac
    inputs/init5k.mac
    inputs/init10k.mac
    inputs/init50k.mac
    inputs/init100k.mac
    inputs/init150k.mac
)

TIMEFORMAT=%R

echo "n;t_s"
for input in "${INPUTS[@]}"; do
    for ((i=1; i<=N_RUNS; i++)); do
        TIME=$(
          { time build/geant-test/geant_test "$input" > /dev/null; } 2>&1
        )
        N=$(grep -oP '(?<=/run/beamOn )\d+' "$input")
        echo "$N;$TIME"
    done
done