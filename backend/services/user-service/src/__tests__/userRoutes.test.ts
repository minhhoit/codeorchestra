import express from 'express'
import request from 'supertest'

// Mock Sequelize and User model before importing routes
jest.mock('../config/database', () => ({
  sequelize: {
    authenticate: jest.fn().mockResolvedValue(undefined),
    sync: jest.fn().mockResolvedValue(undefined),
    define: jest.fn(),
  },
}))

jest.mock('../models/User', () => {
  const mockUser = {
    id: 1,
    email: 'test@example.com',
    username: 'testuser',
    passwordHash: '$2b$10$hashedpassword',
    firstName: 'Test',
    lastName: 'User',
    toJSON: () => ({
      id: 1,
      email: 'test@example.com',
      username: 'testuser',
      passwordHash: '$2b$10$hashedpassword',
      firstName: 'Test',
      lastName: 'User',
    }),
    update: jest.fn().mockResolvedValue(undefined),
    destroy: jest.fn().mockResolvedValue(undefined),
  }

  return {
    User: {
      findAll: jest.fn().mockResolvedValue([mockUser]),
      findByPk: jest.fn().mockResolvedValue(mockUser),
      findOne: jest.fn().mockResolvedValue(mockUser),
      create: jest.fn().mockResolvedValue(mockUser),
      init: jest.fn(),
    },
  }
})

jest.mock('bcrypt', () => ({
  hash: jest.fn().mockResolvedValue('$2b$10$hashedpassword'),
  compare: jest.fn().mockResolvedValue(true),
}))

import userRoutes from '../routes/userRoutes'

const app = express()
app.use(express.json())
app.use('/api/users', userRoutes)

describe('User Routes', () => {
  describe('GET /api/users', () => {
    it('should return all users', async () => {
      const response = await request(app).get('/api/users')
      expect(response.status).toBe(200)
      expect(Array.isArray(response.body)).toBe(true)
    })
  })

  describe('GET /api/users/:id', () => {
    it('should return a user by ID', async () => {
      const response = await request(app).get('/api/users/1')
      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty('email', 'test@example.com')
    })
  })

  describe('POST /api/users/register', () => {
    it('should register a new user', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          email: 'new@example.com',
          username: 'newuser',
          password: 'password123',
          firstName: 'New',
          lastName: 'User',
        })
      expect(response.status).toBe(201)
      expect(response.body).toHaveProperty('token')
      expect(response.body).toHaveProperty('user')
    })

    it('should reject invalid registration data', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          email: 'invalid-email',
          username: 'ab',
          password: '12',
        })
      expect(response.status).toBe(400)
      expect(response.body).toHaveProperty('error')
    })
  })

  describe('POST /api/users/login', () => {
    it('should login a user', async () => {
      const response = await request(app)
        .post('/api/users/login')
        .send({
          email: 'test@example.com',
          password: 'password123',
        })
      expect(response.status).toBe(200)
      expect(response.body).toHaveProperty('token')
      expect(response.body).toHaveProperty('user')
    })
  })
})
