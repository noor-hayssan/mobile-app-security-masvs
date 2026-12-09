#!/usr/bin/env bash
set -euo pipefail
umask 077

cd "$(dirname "$0")"

private_dir="$HOME/dvbank-portfolio-lab"

if [ -e "$private_dir" ]; then
    echo "Existing installation detected. Aborting."
    exit 1
fi

bash scripts/generate-certificates.sh "$private_dir"
bash scripts/generate-environment.sh "$private_dir"
sed -i "s/^HTTPS_PORT=3443$/HTTPS_PORT=${1:-3443}/" "$private_dir/.env"

unset MYSQL_ROOT_PASSWORD DB_PASSWORD JWT_SECRET
unset TLS_DIR MYSQL_TLS_DIR HTTPS_PORT

compose() {
    docker compose \
        --env-file "$private_dir/.env" \
        -f BackendServer/docker-compose.yml \
        -p dvbank-portfolio-lab "$@"
}

compose up -d --build --wait

(
    set -o noclobber
    compose run -T --rm --no-deps api \
        node scripts/seed-demo.js \
        > "$private_dir/demo-credentials.txt"
)

echo "Backend installation completed."
echo "Private credentials: $private_dir/demo-credentials.txt"
echo "Android CA: $private_dir/backend/ca.crt"
