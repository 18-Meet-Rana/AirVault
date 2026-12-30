import app from './app.js'
import { connectDatabase } from './config/db.js'
import env from './config/env.js'
import User from './models/User.js'

try {
  await connectDatabase(env.mongoUri)
  await User.init() // make sure the unique email index exists before taking requests
  app.listen(env.port, '0.0.0.0', (error) => {
    if (error) throw error
    console.log(`AirVault API running on http://localhost:${env.port}`)
  })
} catch (error) {
  console.error('Server failed to start:', error.message)
  process.exit(1)
}
