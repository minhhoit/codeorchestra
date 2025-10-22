.PHONY: help install build test lint clean dev up down logs

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install all dependencies
	@echo "Installing frontend dependencies..."
	cd frontend && npm install
	@echo "Installing API Gateway dependencies..."
	cd backend/services/api-gateway && npm install
	@echo "Installing User Service dependencies..."
	cd backend/services/user-service && npm install
	@echo "Installing Workflow Service dependencies..."
	cd backend/services/workflow-service && npm install
	@echo "Installing AI Agents dependencies..."
	cd ai-agents && pip install -r requirements.txt -r requirements-dev.txt

build: ## Build all services
	@echo "Building frontend..."
	cd frontend && npm run build
	@echo "Building API Gateway..."
	cd backend/services/api-gateway && npm run build
	@echo "Building User Service..."
	cd backend/services/user-service && npm run build
	@echo "Building Workflow Service..."
	cd backend/services/workflow-service && npm run build

test: ## Run all tests
	@echo "Testing frontend..."
	cd frontend && npm test
	@echo "Testing API Gateway..."
	cd backend/services/api-gateway && npm test
	@echo "Testing User Service..."
	cd backend/services/user-service && npm test
	@echo "Testing Workflow Service..."
	cd backend/services/workflow-service && npm test
	@echo "Testing AI Agents..."
	cd ai-agents && pytest

lint: ## Run linters on all services
	@echo "Linting frontend..."
	cd frontend && npm run lint
	@echo "Linting API Gateway..."
	cd backend/services/api-gateway && npm run lint
	@echo "Linting User Service..."
	cd backend/services/user-service && npm run lint
	@echo "Linting Workflow Service..."
	cd backend/services/workflow-service && npm run lint
	@echo "Linting AI Agents..."
	cd ai-agents && black --check src/ && flake8 src/

clean: ## Clean build artifacts and dependencies
	@echo "Cleaning..."
	find . -type d -name "node_modules" -exec rm -rf {} +
	find . -type d -name "dist" -exec rm -rf {} +
	find . -type d -name "build" -exec rm -rf {} +
	find . -type d -name ".next" -exec rm -rf {} +
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type d -name "*.egg-info" -exec rm -rf {} +
	find . -type d -name ".pytest_cache" -exec rm -rf {} +
	find . -type d -name "coverage" -exec rm -rf {} +

dev: ## Start development environment with Docker Compose
	docker-compose up

up: ## Start all services in background
	docker-compose up -d

down: ## Stop all services
	docker-compose down

logs: ## Show logs from all services
	docker-compose logs -f

setup: ## Setup development environment
	@bash scripts/setup-dev.sh

deploy-gke: ## Deploy to Google Kubernetes Engine
	@bash scripts/deploy-gke.sh

build-push: ## Build and push Docker images to GCR
	@bash scripts/build-and-push.sh
