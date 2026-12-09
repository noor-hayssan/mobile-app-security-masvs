#!/usr/bin/env bash
set -euo pipefail
umask 077

if [ "$#" -ne 1 ]; then
    echo "Usage: bash scripts/generate-environment.sh PRIVATE_DIRECTORY"
    exit 1
fi

private_dir="$(cd "$1" && pwd)"
env_file="$private_dir/.env"

if [ -e "$env_file" ]; then
    echo "Refusing to overwrite existing configuration."
    exit 1
fi

test -s "$private_dir/backend/server.crt"
test -s "$private_dir/mysql/server.crt"

set -o noclobber

{
    printf 'MYSQL_ROOT_PASSWORD=%s\n' "$(openssl rand -hex 32)"
    printf 'DB_PASSWORD=%s\n' "$(openssl rand -hex 32)"
    printf 'JWT_SECRET=%s\n' "$(openssl rand -hex 48)"
    printf 'TLS_DIR="%s"\n' "$(cygpath -m "$private_dir/backend")"
    printf 'MYSQL_TLS_DIR="%s"\n' "$(cygpath -m "$private_dir/mysql")"
    printf 'HTTPS_PORT=3443\n'
} > "$env_file"

echo "Private environment generated successfully."
