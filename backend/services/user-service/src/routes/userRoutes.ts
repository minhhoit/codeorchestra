import { Router, Request, Response } from 'express'
import { User } from '../models/User'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = Router()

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

// Create user
router.post('/', async (req: Request, res: Response) => {
  try {
    const { email, username, password, firstName, lastName } = req.body
    const passwordHash = await bcrypt.hash(password, 10)
    
    const user = await User.create({
      email,
      username,
      passwordHash,
      firstName,
      lastName,
    })

    const userResponse = user.toJSON()
    delete (userResponse as any).passwordHash

    res.status(201).json(userResponse)
  } catch (error) {
    res.status(400).json({ error: 'Failed to create user' })
  }
})

// Update user
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const { email, username, firstName, lastName } = req.body
    await user.update({ email, username, firstName, lastName })

    const userResponse = user.toJSON()
    delete (userResponse as any).passwordHash

    res.json(userResponse)
  } catch (error) {
    res.status(400).json({ error: 'Failed to update user' })
  }
})

// Delete user
router.delete('/:id', async (req: Request, res: Response) => {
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
