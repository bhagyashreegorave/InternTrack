const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    })

    console.log('MongoDB connected successfully!')
  } catch (error) {
    console.log('Connection error:', error.message)

    if (error.reason?.servers) {
      for (const [host, server] of error.reason.servers) {
        console.log('Server:', host)
        console.log('Server error:', server.error?.message || 'No detailed error')
        console.log('Server type:', server.type)
      }
    }

    process.exit(1)
  }
}

module.exports = connectDB