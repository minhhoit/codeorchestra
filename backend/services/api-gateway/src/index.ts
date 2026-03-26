import express, { Application, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { Server } from 'socket.io'
import { createServer } from 'http'
import dotenv from 'dotenv'
import rateLimit from 'express-rate-limit'
import axios, { AxiosError } from 'axios'

dotenv.config()

const app: Application = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  },
})

const PORT = process.env.PORT || 3000

// Service URLs
const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:3001'
const WORKFLOW_SERVICE_URL = process.env.WORKFLOW_SERVICE_URL || 'http://localhost:3002'
const AI_AGENTS_URL = process.env.AI_AGENTS_URL || 'http://localhost:8000'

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

// Generic proxy helper
async function proxyRequest(
  req: Request,
  res: Response,
  targetBaseUrl: string,
  pathPrefix: string
): Promise<void> {
  const targetPath = req.originalUrl.replace(pathPrefix, '') || '/'
  const targetUrl = `${targetBaseUrl}${targetPath}`

  try {
    const response = await axios({
      method: req.method as 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
      url: targetUrl,
      data: req.body,
      headers: {
        'Content-Type': req.headers['content-type'] || 'application/json',
        ...(req.headers.authorization
          ? { Authorization: req.headers.authorization }
          : {}),
      },
      timeout: 30000,
      validateStatus: () => true,
    })

    res.status(response.status).json(response.data)
  } catch (error) {
    if (error instanceof AxiosError && error.code === 'ECONNREFUSED') {
      res.status(503).json({ error: 'Service unavailable', target: targetBaseUrl })
    } else {
      res.status(502).json({ error: 'Bad gateway' })
    }
  }
}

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
    },
  })
})

// Proxy to User Service
app.use('/api/users', async (req: Request, res: Response) => {
  await proxyRequest(req, res, USER_SERVICE_URL, '/api/users')
})

// Proxy to Workflow Service
app.use('/api/workflows', async (req: Request, res: Response) => {
  await proxyRequest(req, res, WORKFLOW_SERVICE_URL, '/api/workflows')
})

// Proxy to AI Agents
app.use('/api/ai', async (req: Request, res: Response) => {
  await proxyRequest(req, res, AI_AGENTS_URL, '/api/ai')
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

  socket.on('workflow:subscribe', (workflowId: string) => {
    socket.join(`workflow:${workflowId}`)
    console.log(`Client ${socket.id} subscribed to workflow ${workflowId}`)
  })

  socket.on('workflow:unsubscribe', (workflowId: string) => {
    socket.leave(`workflow:${workflowId}`)
    console.log(`Client ${socket.id} unsubscribed from workflow ${workflowId}`)
  })
})

// Broadcast workflow status update
export function broadcastWorkflowUpdate(
  workflowId: string,
  status: string,
  data: Record<string, unknown>
): void {
  io.to(`workflow:${workflowId}`).emit('workflow:update', {
    workflowId,
    status,
    data,
    timestamp: new Date().toISOString(),
  })
}

// Error handling
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server (only when not in test mode)
if (process.env.NODE_ENV !== 'test') {
  httpServer.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`)
    console.log(`WebSocket server ready`)
  })
}

export { app, httpServer, io }
