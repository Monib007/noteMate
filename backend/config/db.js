const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`MongoDB successfully connected: ${conn.connection.host}`)
        // console.log(`MongoDB successfully connected`)
    }
    catch(err){
        console.error(`MongoDB connection error`)
    }
}

module.exports = connectDB