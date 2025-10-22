#!/bin/bash

# Build and push Docker images to Google Container Registry

set -e

# Check if GCP_PROJECT_ID is set
if [ -z "$GCP_PROJECT_ID" ]; then
    echo "Error: GCP_PROJECT_ID environment variable is not set"
    exit 1
fi

GCR_PREFIX="gcr.io/$GCP_PROJECT_ID"
TAG="${1:-latest}"

echo "Building and pushing images with tag: $TAG"

# Build and push Frontend
echo "Building frontend..."
docker build -t $GCR_PREFIX/frontend:$TAG ./frontend
docker push $GCR_PREFIX/frontend:$TAG

# Build and push API Gateway
echo "Building api-gateway..."
docker build -t $GCR_PREFIX/api-gateway:$TAG ./backend/services/api-gateway
docker push $GCR_PREFIX/api-gateway:$TAG

# Build and push User Service
echo "Building user-service..."
docker build -t $GCR_PREFIX/user-service:$TAG ./backend/services/user-service
docker push $GCR_PREFIX/user-service:$TAG

# Build and push Workflow Service
echo "Building workflow-service..."
docker build -t $GCR_PREFIX/workflow-service:$TAG ./backend/services/workflow-service
docker push $GCR_PREFIX/workflow-service:$TAG

# Build and push AI Agents
echo "Building ai-agents..."
docker build -t $GCR_PREFIX/ai-agents:$TAG ./ai-agents
docker push $GCR_PREFIX/ai-agents:$TAG

echo "All images built and pushed successfully!"
