import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import env from '../config/env.js'
import User from '../models/User.js'

export async function authenticate(req, res, next) {
  const authorization = req.get('authorization')
  const match = authorization && /^Bearer\s+(\S+)$/i.exec(authorization)
  if (!match) {
    return res.status(401).json({ message: 'A bearer token is required.' })
  }

  const token = match[1]

  let payload
  try {
    payload = jwt.verify(token, env.jwtSecret)
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ message: 'The bearer token has expired.' })
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: 'The bearer token is invalid.' })
    }
    return next(error)
  }

  if (
    typeof payload === 'string' ||
    typeof payload.sub !== 'string' ||
    !mongoose.isValidObjectId(payload.sub)
  ) {
    return res.status(401).json({ message: 'The bearer token is invalid.' })
  }

  const user = await User.findById(payload.sub)
  if (!user) return res.status(401).json({ message: 'The token user no longer exists.' })

  req.user = user
  return next()
}
