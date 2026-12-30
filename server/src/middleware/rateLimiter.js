import { rateLimit } from 'express-rate-limit'

const createLimiter = (limit, options = {}) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { message: 'Too many requests. Please try again in 15 minutes.' },
    ...options,
  })

export const apiLimiter = createLimiter(300)
// Stricter, to slow down password guessing.
export const authLimiter = createLimiter(10, { skipSuccessfulRequests: true })
