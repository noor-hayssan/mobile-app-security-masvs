#!/usr/bin/env bash
set -euo pipefail
umask 077

generate_certificate() (
    directory="$1"
    identity="$2"
    san="$3"

    if [ -e "$directory" ]; then
        echo "Directory already exists: $directory"
        return 1
    fi

    mkdir -p "$directory"
    cd "$directory"

    MSYS_NO_PATHCONV=1 openssl req -x509 -newkey rsa:3072 -nodes \
        -sha256 -days 365 -subj "/CN=DVBank-$identity-CA" \
        -keyout ca.key -out ca.crt

    MSYS_NO_PATHCONV=1 openssl req -new -newkey rsa:3072 -nodes \
        -subj "/CN=$identity" \
        -keyout server.key -out server.csr

    printf '%s\n' \
        "subjectAltName=$san" \
        'extendedKeyUsage=serverAuth' \
        'keyUsage=digitalSignature,keyEncipherment' > server.ext

    openssl x509 -req -in server.csr \
        -CA ca.crt -CAkey ca.key -CAcreateserial \
        -days 90 -sha256 -extfile server.ext -out server.crt

    openssl verify -CAfile ca.crt -purpose sslserver server.crt
)

if [ "$#" -ne 1 ]; then
    echo "Usage: bash scripts/generate-certificates.sh PRIVATE_DIRECTORY"
    exit 1
fi

if [ -e "$1" ]; then
    echo "Refusing to overwrite existing directory."
    exit 1
fi

generate_certificate "$1/backend" localhost \
    "DNS:localhost,IP:127.0.0.1,IP:10.0.2.2"

generate_certificate "$1/mysql" mysql "DNS:mysql"

echo "Certificate generation completed."
