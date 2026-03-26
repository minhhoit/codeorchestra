import express, { Application, Request, Response, NextFunction } from 'express'
import dotenv from 'dotenv'
import { Connection, Client } from '@temporalio/client'
import { MongoClient, Db, Collection } from 'mongodb'
import { sampleWorkflow } from './workflows/sampleWorkflow'

dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 3002

let temporalClient: Client | null = null
let mongoClient: MongoClient | null = null
let db: Db | null = null
let workflowCollection: Collection | null = null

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
    if (!temporalClient) {
      return res.status(503).json({ error: 'Temporal client not connected' })
    }

    const { workflowId, input } = req.body
    const resolvedWorkflowId = workflowId || `workflow-${Date.now()}`

    const handle = await temporalClient.workflow.start(sampleWorkflow, {
      taskQueue: 'codeorchestra-tasks',
      workflowId: resolvedWorkflowId,
      args: [input],
    })

    // Store workflow metadata in MongoDB
    if (workflowCollection) {
      await workflowCollection.insertOne({
        workflowId: handle.workflowId,
        runId: handle.firstExecutionRunId,
        input,
        status: 'RUNNING',
        createdAt: new Date(),
        updatedAt: new Date(),
      })
    }

    res.json({
      workflowId: handle.workflowId,
      runId: handle.firstExecutionRunId,
      status: 'RUNNING',
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error starting workflow:', message)
    res.status(500).json({ error: message })
  }
})

// Get workflow status
app.get('/api/workflows/:workflowId', async (req: Request, res: Response) => {
  try {
    const { workflowId } = req.params

    // Try to get from Temporal first
    if (temporalClient) {
      const handle = temporalClient.workflow.getHandle(workflowId)
      const description = await handle.describe()

      // Update MongoDB metadata
      if (workflowCollection) {
        await workflowCollection.updateOne(
          { workflowId },
          {
            $set: {
              status: description.status.name,
              updatedAt: new Date(),
            },
          }
        )
      }

      return res.json({
        workflowId: description.workflowId,
        status: description.status.name,
        type: description.type,
      })
    }

    // Fallback to MongoDB metadata
    if (workflowCollection) {
      const workflow = await workflowCollection.findOne({ workflowId })
      if (workflow) {
        return res.json({
          workflowId: workflow.workflowId,
          status: workflow.status,
          createdAt: workflow.createdAt,
        })
      }
    }

    res.status(404).json({ error: 'Workflow not found' })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    res.status(500).json({ error: message })
  }
})

// List all workflows from MongoDB
app.get('/api/workflows', async (req: Request, res: Response) => {
  try {
    if (!workflowCollection) {
      return res.status(503).json({ error: 'MongoDB not connected' })
    }

    const limit = parseInt(req.query.limit as string) || 20
    const skip = parseInt(req.query.skip as string) || 0

    const workflows = await workflowCollection
      .find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray()

    const total = await workflowCollection.countDocuments()

    res.json({ workflows, total, limit, skip })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    res.status(500).json({ error: message })
  }
})

// Initialize connections
async function initialize(): Promise<void> {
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
    db = mongoClient.db()
    workflowCollection = db.collection('workflows')

    // Create indexes
    await workflowCollection.createIndex({ workflowId: 1 }, { unique: true })
    await workflowCollection.createIndex({ createdAt: -1 })
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('Initialization error:', error)
  }
}

// Error handling
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server (only when not in test mode)
if (process.env.NODE_ENV !== 'test') {
  initialize().then(() => {
    app.listen(PORT, () => {
      console.log(`Workflow Service running on port ${PORT}`)
    })
  })
}

export { app }
