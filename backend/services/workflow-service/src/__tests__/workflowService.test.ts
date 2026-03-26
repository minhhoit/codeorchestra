import express from 'express'
import request from 'supertest'

// Mock Temporal client
jest.mock('@temporalio/client', () => ({
  Connection: {
    connect: jest.fn().mockResolvedValue({}),
  },
  Client: jest.fn().mockImplementation(() => ({
    workflow: {
      start: jest.fn().mockResolvedValue({
        workflowId: 'test-workflow-1',
        firstExecutionRunId: 'run-1',
      }),
      getHandle: jest.fn().mockReturnValue({
        describe: jest.fn().mockResolvedValue({
          workflowId: 'test-workflow-1',
          status: { name: 'RUNNING' },
          type: 'sampleWorkflow',
        }),
      }),
    },
  })),
}))

// Mock MongoDB
jest.mock('mongodb', () => ({
  MongoClient: jest.fn().mockImplementation(() => ({
    connect: jest.fn().mockResolvedValue(undefined),
    db: jest.fn().mockReturnValue({
      collection: jest.fn().mockReturnValue({
        insertOne: jest.fn().mockResolvedValue({ insertedId: 'test-id' }),
        findOne: jest.fn().mockResolvedValue(null),
        find: jest.fn().mockReturnValue({
          sort: jest.fn().mockReturnValue({
            skip: jest.fn().mockReturnValue({
              limit: jest.fn().mockReturnValue({
                toArray: jest.fn().mockResolvedValue([]),
              }),
            }),
          }),
        }),
        countDocuments: jest.fn().mockResolvedValue(0),
        createIndex: jest.fn().mockResolvedValue('index'),
        updateOne: jest.fn().mockResolvedValue({ modifiedCount: 1 }),
      }),
    }),
  })),
  Db: jest.fn(),
  Collection: jest.fn(),
}))

import { app } from '../index'

describe('Workflow Service', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/health')
      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty('status', 'healthy')
      expect(response.body).toHaveProperty('service', 'workflow-service')
      expect(response.body).toHaveProperty('timestamp')
    })
  })

  describe('POST /api/workflows/start', () => {
    it('should return 503 when Temporal is not connected', async () => {
      const response = await request(app)
        .post('/api/workflows/start')
        .send({ input: 'test' })
      expect(response.status).toBe(503)
      expect(response.body).toHaveProperty('error', 'Temporal client not connected')
    })
  })

  describe('GET /api/workflows/:workflowId', () => {
    it('should return 404 when workflow not found', async () => {
      const response = await request(app).get('/api/workflows/nonexistent')
      expect(response.status).toBe(404)
      expect(response.body).toHaveProperty('error', 'Workflow not found')
    })
  })

  describe('GET /api/workflows', () => {
    it('should return 503 when MongoDB not connected', async () => {
      const response = await request(app).get('/api/workflows')
      expect(response.status).toBe(503)
      expect(response.body).toHaveProperty('error', 'MongoDB not connected')
    })
  })
})
