# CodeOrchestra

Cloud-native orchestration platform leveraging modern architecture on Google Cloud Platform.

## Architecture Overview

CodeOrchestra is built with a microservices architecture deployed on Google Cloud Platform (GCP), featuring:

- **Frontend**: Next.js 14 + TypeScript with Material-UI for a modern, responsive user interface
- **Backend**: Node.js/Express microservices architecture with PostgreSQL and MongoDB databases
- **Orchestration**: Temporal.io for reliable workflow management
- **AI Integration**: Claude API via Python FastAPI agents for intelligent automation
- **Infrastructure**: Google Kubernetes Engine (GKE) and Cloud Run for scalable, serverless deployment
- **Real-time Communication**: Socket.io WebSockets for live updates
- **Testing**: Comprehensive testing with Jest (JavaScript/TypeScript), Pytest (Python), and SonarQube for code quality

## Project Structure

```
codeorchestra/
├── frontend/                    # Next.js frontend application
│   ├── src/
│   │   ├── app/                # Next.js app directory
│   │   ├── components/         # React components
│   │   ├── lib/                # Utilities and configurations
│   │   └── services/           # API and WebSocket services
│   └── package.json
│
├── backend/
│   └── services/
│       ├── api-gateway/        # API Gateway with Socket.io
│       ├── user-service/       # User management with PostgreSQL
│       └── workflow-service/   # Temporal.io workflows with MongoDB
│
├── ai-agents/                  # Python FastAPI AI agents
│   ├── src/
│   │   ├── agents/
│   │   ├── models/
│   │   └── services/
│   └── requirements.txt
│
├── infrastructure/
│   ├── k8s/                    # Kubernetes manifests for GKE
│   ├── cloudrun/               # Cloud Run configurations
│   └── terraform/              # Infrastructure as Code
│
└── .github/workflows/          # CI/CD pipelines
```

## Technology Stack

### Frontend
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **UI Library**: Material-UI (MUI)
- **State Management**: React Hooks + SWR for data fetching
- **Real-time**: Socket.io Client
- **Testing**: Jest + React Testing Library

### Backend Microservices
- **Runtime**: Node.js 18
- **Framework**: Express.js
- **Language**: TypeScript
- **Databases**: 
  - PostgreSQL (User data)
  - MongoDB (Workflow data)
- **ORM**: Sequelize (PostgreSQL)
- **Testing**: Jest + ts-jest

### Workflow Orchestration
- **Platform**: Temporal.io
- **Use Case**: Reliable workflow execution and state management

### AI Agents
- **Framework**: FastAPI
- **Language**: Python 3.11
- **AI Provider**: Anthropic Claude API
- **Testing**: Pytest

### Infrastructure
- **Container Orchestration**: Google Kubernetes Engine (GKE)
- **Serverless**: Google Cloud Run
- **Container Registry**: Google Container Registry (GCR)
- **CI/CD**: GitHub Actions
- **Code Quality**: SonarQube

## Getting Started

### Prerequisites

- Node.js 18 or higher
- Python 3.11 or higher
- Docker and Docker Compose
- kubectl (for Kubernetes)
- gcloud CLI (for GCP deployment)

### Local Development with Docker Compose

1. Clone the repository:
```bash
git clone https://github.com/minhhoit/codeorchestra.git
cd codeorchestra
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start all services:
```bash
docker-compose up -d
```

4. Access the services:
- Frontend: http://localhost:3003
- API Gateway: http://localhost:3000
- User Service: http://localhost:3001
- Workflow Service: http://localhost:3002
- AI Agents: http://localhost:8000
- Temporal UI: http://localhost:8080
- PostgreSQL: localhost:5432
- MongoDB: localhost:27017

### Local Development (Individual Services)

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### API Gateway
```bash
cd backend/services/api-gateway
npm install
npm run dev
```

#### User Service
```bash
cd backend/services/user-service
npm install
npm run dev
```

#### Workflow Service
```bash
cd backend/services/workflow-service
npm install
npm run dev
# In a separate terminal, start the Temporal worker:
npm run worker
```

#### AI Agents
```bash
cd ai-agents
pip install -r requirements.txt
uvicorn src.main:app --reload
```

## Testing

### Run all tests

#### Frontend
```bash
cd frontend
npm test
npm run test:coverage
```

#### Backend Services
```bash
cd backend/services/api-gateway
npm test
npm run test:coverage
```

#### AI Agents
```bash
cd ai-agents
pytest
pytest --cov=src --cov-report=html
```

### Linting

#### Frontend & Backend
```bash
npm run lint
```

#### AI Agents
```bash
black src/
flake8 src/
mypy src/
```

## Deployment

### Deploy to Google Kubernetes Engine (GKE)

1. Set up GCP credentials:
```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

2. Create GKE cluster:
```bash
gcloud container clusters create codeorchestra-cluster \
  --region us-central1 \
  --num-nodes 3 \
  --machine-type n1-standard-2
```

3. Build and push Docker images:
```bash
# Configure Docker for GCR
gcloud auth configure-docker gcr.io

# Build and push images
./scripts/build-and-push.sh
```

4. Deploy to GKE:
```bash
kubectl apply -f infrastructure/k8s/namespace.yaml
kubectl apply -f infrastructure/k8s/
```

5. Check deployment status:
```bash
kubectl get pods -n codeorchestra
kubectl get services -n codeorchestra
```

### Deploy to Cloud Run

```bash
# Deploy API Gateway
gcloud run deploy codeorchestra-api-gateway \
  --image gcr.io/YOUR_PROJECT_ID/api-gateway:latest \
  --region us-central1 \
  --platform managed

# Deploy AI Agents
gcloud run deploy codeorchestra-ai-agents \
  --image gcr.io/YOUR_PROJECT_ID/ai-agents:latest \
  --region us-central1 \
  --platform managed
```

## CI/CD Pipeline

The project uses GitHub Actions for continuous integration and deployment:

1. **Test Stage**: Runs linting and tests for all services
2. **SonarQube Analysis**: Code quality and security scanning
3. **Build Stage**: Builds Docker images and pushes to GCR
4. **Deploy Stage**: Deploys to GKE

To enable CI/CD, configure these GitHub secrets:
- `GCP_PROJECT_ID`: Your GCP project ID
- `GCP_SA_KEY`: Service account key for GCP authentication
- `SONAR_TOKEN`: SonarQube authentication token
- `SONAR_HOST_URL`: SonarQube server URL
- `ANTHROPIC_API_KEY`: Claude API key

## API Documentation

### API Gateway Endpoints

- `GET /health` - Health check
- `GET /api` - API information
- `GET /api/users` - User service proxy
- `GET /api/workflows` - Workflow service proxy
- `GET /api/ai` - AI agents proxy

### User Service Endpoints

- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Workflow Service Endpoints

- `POST /api/workflows/start` - Start a new workflow
- `GET /api/workflows/:workflowId` - Get workflow status

### AI Agents Endpoints

- `POST /api/chat` - Chat with Claude AI
- `POST /api/analyze` - Analyze text
- `POST /api/code-review` - Review code

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.
