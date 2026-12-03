#!/bin/bash

echo "Setting up CodeRun Platform..."

if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

if ! command -v mongod &> /dev/null; then
    echo "MongoDB not found locally. /api/run will still work, or configure MONGODB_URI for submission persistence."
fi

echo "Installing dependencies..."
npm install

if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo "Created .env.local from .env.example"
fi

echo ""
echo "Setup complete!"
echo "Run \"npm run dev\" to start CodeRun at http://localhost:3000"
