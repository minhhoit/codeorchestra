import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { Server } from 'socket.io'
import { createServer } from 'http'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'

dotenv.config()

const app: Application = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST'],
  },
})

const PORT = process.env.PORT || 3000

// Middleware
app.use(helmet())
app.use(cors())
app.use(morgan('combined'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
})
app.use('/api/', limiter)

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() })
})

// API Routes
app.get('/api', (req: Request, res: Response) => {
  res.json({ 
    message: 'CodeOrchestra API Gateway',
    version: '1.0.0',
    services: {
      users: '/api/users',
      workflows: '/api/workflows',
      ai: '/api/ai',
    }
  })
})

// Proxy to User Service
app.use('/api/users', async (req: Request, res: Response) => {
  const userServiceUrl = process.env.USER_SERVICE_URL || 'http://localhost:3001'
  // In production, implement proper proxying logic
  res.json({ message: 'User service proxy', target: userServiceUrl })
})

// Proxy to Workflow Service
app.use('/api/workflows', async (req: Request, res: Response) => {
  const workflowServiceUrl = process.env.WORKFLOW_SERVICE_URL || 'http://localhost:3002'
  res.json({ message: 'Workflow service proxy', target: workflowServiceUrl })
})

// Proxy to AI Agents
app.use('/api/ai', async (req: Request, res: Response) => {
  const aiAgentsUrl = process.env.AI_AGENTS_URL || 'http://localhost:8000'
  res.json({ message: 'AI agents proxy', target: aiAgentsUrl })
})

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })

  socket.on('message', (data) => {
    console.log('Message received:', data)
    socket.emit('message', { echo: data })
  })
})

// Error handling
app.use((err: Error, req: Request, res: Response, next: any) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
httpServer.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`)
  console.log(`WebSocket server ready`)
})

export { app, httpServer, io }
