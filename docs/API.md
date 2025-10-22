# API Documentation

## Base URLs

- **Development**: 
  - API Gateway: `http://localhost:3000`
  - User Service: `http://localhost:3001`
  - Workflow Service: `http://localhost:3002`
  - AI Agents: `http://localhost:8000`

- **Production**: 
  - API Gateway: `https://api.codeorchestra.com`
  - AI Agents: `https://ai.codeorchestra.com`

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## API Gateway

### Health Check

**GET** `/health`

Check the health status of the API Gateway.

**Response**
```json
{
  "status": "healthy",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

### API Information

**GET** `/api`

Get information about available services.

**Response**
```json
{
  "message": "CodeOrchestra API Gateway",
  "version": "1.0.0",
  "services": {
    "users": "/api/users",
    "workflows": "/api/workflows",
    "ai": "/api/ai"
  }
}
```

## User Service

### List Users

**GET** `/api/users`

Get a list of all users.

**Response**
```json
[
  {
    "id": 1,
    "email": "user@example.com",
    "username": "johndoe",
    "firstName": "John",
    "lastName": "Doe",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
]
```

### Get User by ID

**GET** `/api/users/:id`

Get details of a specific user.

**Parameters**
- `id` (path): User ID

**Response**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "johndoe",
  "firstName": "John",
  "lastName": "Doe",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

**Error Response**
```json
{
  "error": "User not found"
}
```

### Create User

**POST** `/api/users`

Create a new user.

**Request Body**
```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "johndoe",
  "firstName": "John",
  "lastName": "Doe",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z"
}
```

**Error Response**
```json
{
  "error": "Failed to create user"
}
```

### Update User

**PUT** `/api/users/:id`

Update an existing user.

**Parameters**
- `id` (path): User ID

**Request Body**
```json
{
  "email": "newemail@example.com",
  "username": "newusername",
  "firstName": "Jane",
  "lastName": "Smith"
}
```

**Response**
```json
{
  "id": 1,
  "email": "newemail@example.com",
  "username": "newusername",
  "firstName": "Jane",
  "lastName": "Smith",
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T12:00:00.000Z"
}
```

### Delete User

**DELETE** `/api/users/:id`

Delete a user.

**Parameters**
- `id` (path): User ID

**Response**
- Status: `204 No Content`

**Error Response**
```json
{
  "error": "User not found"
}
```

## Workflow Service

### Start Workflow

**POST** `/api/workflows/start`

Start a new workflow execution.

**Request Body**
```json
{
  "workflowId": "unique-workflow-id",
  "input": "workflow input data"
}
```

**Response**
```json
{
  "workflowId": "unique-workflow-id",
  "runId": "run-id-123"
}
```

**Error Response**
```json
{
  "error": "Error message"
}
```

### Get Workflow Status

**GET** `/api/workflows/:workflowId`

Get the status of a workflow execution.

**Parameters**
- `workflowId` (path): Workflow ID

**Response**
```json
{
  "workflowId": "unique-workflow-id",
  "status": "RUNNING",
  "type": "sampleWorkflow"
}
```

**Error Response**
```json
{
  "error": "Workflow not found"
}
```

## AI Agents

### Root Endpoint

**GET** `/`

Get service information.

**Response**
```json
{
  "service": "CodeOrchestra AI Agents",
  "version": "1.0.0",
  "status": "running",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

### Health Check

**GET** `/health`

Check the health status of the AI Agents service.

**Response**
```json
{
  "status": "healthy",
  "service": "ai-agents",
  "timestamp": "2025-01-01T00:00:00.000Z",
  "claude_configured": true
}
```

### Chat with AI

**POST** `/api/chat`

Send a prompt to Claude AI and get a response.

**Request Body**
```json
{
  "prompt": "What is cloud-native architecture?",
  "max_tokens": 1024,
  "temperature": 0.7
}
```

**Response**
```json
{
  "response": "Cloud-native architecture is...",
  "model": "claude-3-opus-20240229",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

**Error Response**
```json
{
  "detail": "Error message"
}
```

### Analyze Text

**POST** `/api/analyze`

Analyze text using Claude AI.

**Request Body**
```json
{
  "text": "Your text to analyze",
  "analysis_type": "sentiment"
}
```

**Analysis Types**
- `sentiment`: Analyze sentiment
- `summary`: Generate summary
- `key_points`: Extract key points

**Response**
```json
{
  "result": "Analysis result...",
  "analysis_type": "sentiment",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

**Error Response**
```json
{
  "detail": "Error message"
}
```

### Code Review

**POST** `/api/code-review`

Get AI-powered code review.

**Request Body**
```json
{
  "code": "function hello() { console.log('world'); }",
  "language": "javascript"
}
```

**Response**
```json
{
  "review": "Code review feedback...",
  "language": "javascript",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

**Error Response**
```json
{
  "detail": "Error message"
}
```

## WebSocket Events

The API Gateway provides WebSocket support via Socket.io.

### Connection

Connect to WebSocket server:
```javascript
const socket = io('ws://localhost:3000');
```

### Events

#### Connect
Emitted when client successfully connects.

```javascript
socket.on('connect', () => {
  console.log('Connected:', socket.id);
});
```

#### Disconnect
Emitted when client disconnects.

```javascript
socket.on('disconnect', () => {
  console.log('Disconnected');
});
```

#### Message
Send and receive messages.

```javascript
// Send message
socket.emit('message', { text: 'Hello' });

// Receive message
socket.on('message', (data) => {
  console.log('Received:', data);
});
```

## Error Codes

| Status Code | Description |
|------------|-------------|
| 200 | Success |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Rate Limiting

API Gateway implements rate limiting:
- **Window**: 15 minutes
- **Max Requests**: 100 per IP address

## CORS

CORS is enabled for all origins in development. In production, configure allowed origins via environment variables.

## Examples

### cURL Examples

#### Get Users
```bash
curl -X GET http://localhost:3000/api/users
```

#### Create User
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "johndoe",
    "password": "securePassword123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### Chat with AI
```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Explain microservices architecture",
    "max_tokens": 500
  }'
```

### JavaScript Examples

#### Fetch Users
```javascript
const response = await fetch('http://localhost:3000/api/users');
const users = await response.json();
console.log(users);
```

#### Create User
```javascript
const response = await fetch('http://localhost:3000/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'user@example.com',
    username: 'johndoe',
    password: 'securePassword123',
    firstName: 'John',
    lastName: 'Doe',
  }),
});
const user = await response.json();
console.log(user);
```

#### WebSocket Connection
```javascript
import io from 'socket.io-client';

const socket = io('ws://localhost:3000');

socket.on('connect', () => {
  console.log('Connected');
  socket.emit('message', { text: 'Hello' });
});

socket.on('message', (data) => {
  console.log('Received:', data);
});
```

### Python Examples

#### Chat with AI
```python
import requests

response = requests.post(
    'http://localhost:8000/api/chat',
    json={
        'prompt': 'Explain cloud-native architecture',
        'max_tokens': 500
    }
)
data = response.json()
print(data['response'])
```

#### Analyze Text
```python
import requests

response = requests.post(
    'http://localhost:8000/api/analyze',
    json={
        'text': 'This is a great product!',
        'analysis_type': 'sentiment'
    }
)
data = response.json()
print(data['result'])
```

## Support

For issues or questions about the API:
- Open an issue on GitHub
- Contact the development team
- Check the documentation at `/docs`
