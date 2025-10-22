# Contributing to CodeOrchestra

Thank you for your interest in contributing to CodeOrchestra! This document provides guidelines and instructions for contributing.

## Code of Conduct

Be respectful, professional, and inclusive in all interactions.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/codeorchestra.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Commit your changes: `git commit -m "Description of changes"`
6. Push to your fork: `git push origin feature/your-feature-name`
7. Open a Pull Request

## Development Setup

### Prerequisites
- Node.js 18+
- Python 3.11+
- Docker and Docker Compose
- Make (optional, for convenience)

### Installation
```bash
# Using Make
make install

# Or manually
cd frontend && npm install
cd backend/services/api-gateway && npm install
cd backend/services/user-service && npm install
cd backend/services/workflow-service && npm install
cd ai-agents && pip install -r requirements.txt -r requirements-dev.txt
```

### Running Locally
```bash
# Start all services with Docker Compose
make up

# Or manually
docker-compose up -d
```

## Coding Standards

### TypeScript/JavaScript
- Use TypeScript for all new code
- Follow ESLint configuration
- Use async/await for asynchronous operations
- Write meaningful variable and function names
- Add JSDoc comments for public APIs

### Python
- Follow PEP 8 style guide
- Use Black for code formatting
- Use type hints
- Write docstrings for functions and classes

### General
- Keep functions small and focused
- Write self-documenting code
- Avoid deep nesting
- Handle errors appropriately
- Don't commit commented-out code

## Testing

### Writing Tests
- Write tests for all new features
- Maintain or improve code coverage
- Test edge cases and error conditions
- Use descriptive test names

### Running Tests
```bash
# Run all tests
make test

# Run tests for specific service
cd frontend && npm test
cd backend/services/api-gateway && npm test
cd ai-agents && pytest
```

## Pull Request Process

1. **Update Documentation**: Update README and other docs as needed
2. **Write Tests**: Ensure your changes are covered by tests
3. **Lint Your Code**: Run linters and fix any issues
4. **Run Tests**: Ensure all tests pass
5. **Update CHANGELOG**: Add your changes to CHANGELOG.md (if applicable)
6. **Create PR**: Open a Pull Request with a clear description

### PR Description Template
```
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests added/updated
- [ ] All tests passing
- [ ] Linting passing

## Screenshots (if applicable)

## Additional Notes
```

## Commit Message Guidelines

Follow conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(frontend): add user profile page
fix(api-gateway): resolve CORS issue with Socket.io
docs(readme): update installation instructions
```

## Project Structure

### Frontend
```
frontend/
├── src/
│   ├── app/          # Next.js app directory
│   ├── components/   # Reusable React components
│   ├── lib/          # Utilities and configurations
│   └── services/     # API and WebSocket services
```

### Backend Services
```
backend/services/
├── api-gateway/
│   └── src/
│       ├── routes/
│       ├── middleware/
│       └── services/
├── user-service/
│   └── src/
│       ├── models/
│       ├── routes/
│       └── controllers/
└── workflow-service/
    └── src/
        ├── workflows/
        └── activities/
```

### AI Agents
```
ai-agents/
├── src/
│   ├── agents/
│   ├── models/
│   └── services/
└── tests/
```

## Adding New Features

### Frontend Component
1. Create component in `frontend/src/components/`
2. Add tests in same directory or `__tests__/`
3. Update relevant pages
4. Add to Storybook (if applicable)

### Backend Service
1. Define routes in `routes/`
2. Implement business logic
3. Add database models if needed
4. Write tests
5. Update API documentation

### AI Agent
1. Create agent class in `ai-agents/src/agents/`
2. Add service methods in `services/`
3. Expose endpoints in `main.py`
4. Write tests
5. Update documentation

## Debugging

### Frontend
```bash
cd frontend
npm run dev
# Open http://localhost:3000 and use browser dev tools
```

### Backend Services
```bash
cd backend/services/api-gateway
npm run dev
# Service runs with hot reload
# Add debugger statements or use Node debugger
```

### Python AI Agents
```bash
cd ai-agents
uvicorn src.main:app --reload
# Use print statements or pdb debugger
```

## Common Issues

### Port Already in Use
```bash
# Find process using port
lsof -i :3000
# Kill process
kill -9 <PID>
```

### Database Connection Issues
- Check DATABASE_URL in .env
- Ensure PostgreSQL/MongoDB are running
- Check credentials

### Docker Issues
```bash
# Clean up Docker
docker-compose down -v
docker system prune -a
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Temporal.io Documentation](https://docs.temporal.io/)
- [Material-UI Documentation](https://mui.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## Questions?

- Open an issue for bugs or feature requests
- Start a discussion for questions or ideas
- Contact maintainers for security issues

Thank you for contributing to CodeOrchestra!
