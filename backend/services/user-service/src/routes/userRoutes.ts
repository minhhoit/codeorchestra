import { Router, Request, Response } from 'express'
import { User } from '../models/User'
import bcrypt from 'bcrypt'
import Joi from 'joi'
import { authenticateToken, generateToken, AuthRequest } from '../middleware/auth'

const router = Router()

// Validation schemas
const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  username: Joi.string().min(3).max(30).required(),
  password: Joi.string().min(6).required(),
  firstName: Joi.string().max(50).optional(),
  lastName: Joi.string().max(50).optional(),
})

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
})

const updateSchema = Joi.object({
  email: Joi.string().email().optional(),
  username: Joi.string().min(3).max(30).optional(),
  firstName: Joi.string().max(50).optional(),
  lastName: Joi.string().max(50).optional(),
})

// Register new user
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { error, value } = registerSchema.validate(req.body)
    if (error) {
      return res.status(400).json({ error: error.details[0].message })
    }

    const { email, username, password, firstName, lastName } = value
    const passwordHash = await bcrypt.hash(password, 10)

    const user = await User.create({
      email,
      username,
      passwordHash,
      firstName,
      lastName,
    })

    const token = generateToken(user.id)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _, ...userResponse } = user.toJSON()

    res.status(201).json({ user: userResponse, token })
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ error: 'Email or username already exists' })
    }
    res.status(400).json({ error: 'Failed to create user' })
  }
})

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { error, value } = loginSchema.validate(req.body)
    if (error) {
      return res.status(400).json({ error: error.details[0].message })
    }

    const { email, password } = value
    const user = await User.findOne({ where: { email } })

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash)
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const token = generateToken(user.id)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _ph, ...userResponse } = user.toJSON()

    res.json({ user: userResponse, token })
  } catch (error) {
    res.status(500).json({ error: 'Login failed' })
  }
})

// Get all users
router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['passwordHash'] },
    })
    res.json(users)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' })
  }
})

// Get user by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['passwordHash'] },
    })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' })
  }
})

// Create user (backward compatible)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { error, value } = registerSchema.validate(req.body)
    if (error) {
      return res.status(400).json({ error: error.details[0].message })
    }

    const { email, username, password, firstName, lastName } = value
    const passwordHash = await bcrypt.hash(password, 10)

    const user = await User.create({
      email,
      username,
      passwordHash,
      firstName,
      lastName,
    })

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _pw, ...userResponse } = user.toJSON()

    res.status(201).json(userResponse)
  } catch (error) {
    res.status(400).json({ error: 'Failed to create user' })
  }
})

// Update user (requires authentication)
router.put('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { error, value } = updateSchema.validate(req.body)
    if (error) {
      return res.status(400).json({ error: error.details[0].message })
    }

    const user = await User.findByPk(req.params.id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    await user.update(value)

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash: _hash, ...userResponse } = user.toJSON()

    res.json(userResponse)
  } catch (error) {
    res.status(400).json({ error: 'Failed to update user' })
  }
})

// Delete user (requires authentication)
router.delete('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    await user.destroy()
    res.status(204).send()
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' })
  }
})

export default router
