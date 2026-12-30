import 'dotenv/config'

const { PORT = '5000', MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN = '1d', CORS_ORIGINS } = process.env

if (!MONGODB_URI) throw new Error('MONGODB_URI is missing. Copy .env.example to .env and set it.')
if (!JWT_SECRET || JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be at least 32 characters.')

export default {
  port: Number(PORT),
  mongoUri: MONGODB_URI,
  jwtSecret: JWT_SECRET,
  jwtExpiresIn: JWT_EXPIRES_IN,
  corsOrigins: (CORS_ORIGINS || 'http://localhost:5173,http://localhost:5174,http://localhost:5175')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
}
