require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const bookRoutes = require('./routes/bookRoutes')

const app = express()

app.use(cors())

app.get('/', (req, res) => {
  res.send('The Readers Find Backend is running!')
})

app.use('/api/books', bookRoutes)

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((error) => console.log(error))

app.listen(5000, () => {
  console.log('Server running on port 5000')
})