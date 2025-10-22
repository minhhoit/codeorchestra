#!/bin/bash

# Deploy to Google Kubernetes Engine

set -e

NAMESPACE="codeorchestra"
CLUSTER_NAME="${GKE_CLUSTER_NAME:-codeorchestra-cluster}"
REGION="${GCP_REGION:-us-central1}"

echo "Deploying to GKE cluster: $CLUSTER_NAME in region: $REGION"

# Get cluster credentials
echo "Getting cluster credentials..."
gcloud container clusters get-credentials $CLUSTER_NAME --region $REGION

# Apply Kubernetes manifests
echo "Applying Kubernetes manifests..."
kubectl apply -f infrastructure/k8s/namespace.yaml
kubectl apply -f infrastructure/k8s/

# Wait for deployments to be ready
echo "Waiting for deployments to be ready..."
kubectl rollout status deployment/api-gateway -n $NAMESPACE
kubectl rollout status deployment/user-service -n $NAMESPACE
kubectl rollout status deployment/workflow-service -n $NAMESPACE
kubectl rollout status deployment/ai-agents -n $NAMESPACE
kubectl rollout status deployment/frontend -n $NAMESPACE

# Get service endpoints
echo "Getting service endpoints..."
kubectl get services -n $NAMESPACE

echo "Deployment completed successfully!"
