import express, { Application, Request, Response } from 'express'
import dotenv from 'dotenv'
import { Connection, Client } from '@temporalio/client'
import { MongoClient } from 'mongodb'
import { sampleWorkflow } from './workflows/sampleWorkflow'

dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 3002

let temporalClient: Client
let mongoClient: MongoClient

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'healthy', 
    service: 'workflow-service', 
    timestamp: new Date().toISOString(),
    temporal: temporalClient ? 'connected' : 'disconnected',
    mongodb: mongoClient ? 'connected' : 'disconnected',
  })
})

// Start a workflow
app.post('/api/workflows/start', async (req: Request, res: Response) => {
  try {
    const { workflowId, input } = req.body
    
    const handle = await temporalClient.workflow.start(sampleWorkflow, {
      taskQueue: 'codeorchestra-tasks',
      workflowId: workflowId || `workflow-${Date.now()}`,
      args: [input],
    })

    res.json({
      workflowId: handle.workflowId,
      runId: handle.firstExecutionRunId,
    })
  } catch (error: any) {
    console.error('Error starting workflow:', error)
    res.status(500).json({ error: error.message })
  }
})

// Get workflow status
app.get('/api/workflows/:workflowId', async (req: Request, res: Response) => {
  try {
    const { workflowId } = req.params
    const handle = temporalClient.workflow.getHandle(workflowId)
    const description = await handle.describe()
    
    res.json({
      workflowId: description.workflowId,
      status: description.status,
      type: description.type,
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

// Initialize connections
async function initialize() {
  try {
    // Connect to Temporal
    const connection = await Connection.connect({
      address: process.env.TEMPORAL_ADDRESS || 'localhost:7233',
    })
    temporalClient = new Client({ connection })
    console.log('Connected to Temporal')

    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/codeorchestra'
    mongoClient = new MongoClient(mongoUri)
    await mongoClient.connect()
    console.log('Connected to MongoDB')

  } catch (error) {
    console.error('Initialization error:', error)
  }
}

// Error handling
app.use((err: Error, req: Request, res: Response, next: any) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
initialize().then(() => {
  app.listen(PORT, () => {
    console.log(`Workflow Service running on port ${PORT}`)
  })
})

export { app }
