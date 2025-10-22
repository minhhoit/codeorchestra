#!/bin/bash

# Setup development environment

set -e

echo "Setting up CodeOrchestra development environment..."

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend && npm install && cd ..

# Install backend service dependencies
echo "Installing backend service dependencies..."
for service in api-gateway user-service workflow-service; do
    echo "Installing $service dependencies..."
    cd backend/services/$service && npm install && cd ../../..
done

# Install Python dependencies for AI agents
echo "Installing AI agents dependencies..."
cd ai-agents
if command -v python3 &> /dev/null; then
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    pip install -r requirements-dev.txt
    deactivate
else
    echo "Python 3 not found, skipping AI agents setup"
fi
cd ..

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "Please update .env with your configuration"
fi

echo "Development environment setup complete!"
echo "To start the application, run: docker-compose up"
