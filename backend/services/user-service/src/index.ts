import express, { Application, Request, Response, NextFunction } from 'express'
import dotenv from 'dotenv'
import { sequelize } from './config/database'
import userRoutes from './routes/userRoutes'

dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', service: 'user-service', timestamp: new Date().toISOString() })
})

// Routes
app.use('/api/users', userRoutes)

// Database connection
if (process.env.NODE_ENV !== 'test') {
  sequelize
    .authenticate()
    .then(() => {
      console.log('PostgreSQL connected successfully')
      return sequelize.sync()
    })
    .then(() => {
      console.log('Database synchronized')
    })
    .catch((error) => {
      console.error('Unable to connect to the database:', error)
    })
}

// Error handling
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Internal server error' })
})

// Start server
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`)
  })
}

export { app }
