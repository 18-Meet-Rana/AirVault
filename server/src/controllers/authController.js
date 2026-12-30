import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import env from '../config/env.js'
import User from '../models/User.js'

// Compared against when the email is unknown, so both failures take similar time.
const dummyHash = bcrypt.hashSync('not-a-real-password', 12)

const signToken = (user) =>
  jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn })

// bcrypt only reads the first 72 bytes of a password.
const isValidPassword = (value) =>
  typeof value === 'string' && value.length >= 8 && Buffer.byteLength(value) <= 72

export async function register(req, res) {
  const { name, email, password } = req.body ?? {}

  if (typeof name !== 'string' || typeof email !== 'string' || !isValidPassword(password)) {
    return res.status(400).json({ message: 'Name, email and a password of 8 to 72 characters are required.' })
  }

  // role is deliberately not read from the request, so nobody can register as admin.
  const user = await User.create({ name, email, password })
  return res.status(201).json({ token: signToken(user), user })
}

export async function login(req, res) {
  const { email, password } = req.body ?? {}

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required.' })
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
  const matches = user ? await user.comparePassword(password) : await bcrypt.compare(password, dummyHash)

  if (!user || !matches) return res.status(401).json({ message: 'Invalid email or password.' })
  return res.json({ token: signToken(user), user })
}

export function me(req, res) {
  return res.json({ user: req.user })
}
