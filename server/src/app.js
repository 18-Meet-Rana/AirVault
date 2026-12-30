import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import mongoose from 'mongoose'
import env from './config/env.js'
import { apiLimiter } from './middleware/rateLimiter.js'
import authRoutes from './routes/authRoutes.js'

const app = express()

app.use(helmet())
app.use(cors({ origin: env.corsOrigins }))

// Declared before the limiter so monitoring is never blocked.
app.get('/api/health', (_req, res) => {
  const connected = mongoose.connection.readyState === 1
  res.status(connected ? 200 : 503).json({
    status: connected ? 'ok' : 'degraded',
    database: connected ? 'connected' : 'disconnected',
    uptime: Math.round(process.uptime()),
  })
})

app.use('/api', apiLimiter)
app.use(express.json({ limit: '10kb' }))
app.use('/api/auth', authRoutes)

app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }))

app.use((error, _req, res, _next) => {
  if (error.code === 11000) return res.status(409).json({ message: 'That email is already registered.' })
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors)[0].message })
  }
  const status = error.status ?? 500
  if (status >= 500) console.error(error)
  return res.status(status).json({ message: status >= 500 ? 'Something went wrong.' : 'Invalid request.' })
})

export default app
