import request from 'supertest'
import { app } from './index'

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
      expect(response.body).toHaveProperty('message', 'CodeOrchestra API Gateway')
      expect(response.body).toHaveProperty('version', '1.0.0')
      expect(response.body).toHaveProperty('services')
      expect(response.body.services).toHaveProperty('users', '/api/users')
      expect(response.body.services).toHaveProperty('workflows', '/api/workflows')
      expect(response.body.services).toHaveProperty('ai', '/api/ai')
    })
  })

  describe('Proxy Routes', () => {
    it('should return 503 when user service is unavailable', async () => {
      const response = await request(app).get('/api/users')
      expect(response.status).toBe(503)
      expect(response.body).toHaveProperty('error', 'Service unavailable')
    })

    it('should return 503 when workflow service is unavailable', async () => {
      const response = await request(app).get('/api/workflows')
      expect(response.status).toBe(503)
      expect(response.body).toHaveProperty('error', 'Service unavailable')
    })

    it('should return 503 when AI agents service is unavailable', async () => {
      const response = await request(app).get('/api/ai')
      expect(response.status).toBe(503)
      expect(response.body).toHaveProperty('error', 'Service unavailable')
    })
  })
})
