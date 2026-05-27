#!/bin/bash

APP_NAME="cutcalendar"

# Detect operating system
OS="$(uname -s)"

case "$OS" in
    Linux*)     MACHINE_IP=$(hostname -I | awk '{print $1}') ;;
    Darwin*)    MACHINE_IP=$(ifconfig en0 | grep 'inet ' | awk '{print $2}') ;; # For macOS, using en0 as the network interface
    CYGWIN*|MINGW*) MACHINE_IP=$(ipconfig | grep -i "IPv4" | grep -v "169." | awk '{print $NF}' | head -n 1) ;;
    *)          echo "Unsupported operating system"; exit 1 ;;
esac

# Check if a valid IP was obtained
if [ -z "$MACHINE_IP" ]; then
  echo "Failed to obtain the machine IP. Check your network configuration."
  exit 1
fi

# Check if docker-compose.yml exists and remove it if it does
if [ -f "docker-compose.yml" ]; then
    rm docker-compose.yml
    echo "docker-compose.yml removed."
else
    echo "docker-compose.yml does not exist."
fi

# Check if .env exists and remove it if it does
if [ -f ".env" ]; then
    rm .env
    echo ".env removed."
else
    echo ".env does not exist."
fi

# Generate docker-compose.yml from the template
sed -e "s/\$MACHINE_IP/$MACHINE_IP/g" \
    -e "s/\$APP_NAME/$APP_NAME/g" \
    docker-compose-template.yml > docker-compose.yml

# Generate .env from the template
sed -e "s/\$MACHINE_IP/$MACHINE_IP/g" \
    -e "s/\$APP_NAME/$APP_NAME/g" \
    template.env > .env

# Run docker-compose
docker compose build --no-cache
docker compose up -d