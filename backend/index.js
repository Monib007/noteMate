const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const noteRoutes = require('./routes/noteRoutes')

dotenv.config()

const app = express()
connectDB()

const PORT = process.env.PORT || 5000

app.use(express.json())

app.get('/', (req, res) =>{
    res.json({message: 'Hello from the backend of noteMate'})
})

app.use('/api/notes', noteRoutes)

app.listen(PORT, () => {
    console.log(`Server successfully running on PORT : ${PORT}`)
})