#!/bin/bash

echo "========================================"
echo "Running Static Build in Development Mode"
echo "========================================"

# Set execution permissions
chmod +x ./scripts/build-static.sh

# Build the static export first
./scripts/build-static.sh

# Run the static server
cd out
echo "🚀 Starting static server with middleware simulation..."
node server.js
