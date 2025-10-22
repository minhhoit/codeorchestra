import request from 'supertest'
import { app } from '../src/index'

describe('API Gateway', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/health')
      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty('status', 'healthy')
      expect(response.body).toHaveProperty('timestamp')
    })
  })

  describe('GET /api', () => {
    it('should return API information', async () => {
      const response = await request(app).get('/api')
      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty('message')
      expect(response.body).toHaveProperty('version')
      expect(response.body).toHaveProperty('services')
    })
  })
})
