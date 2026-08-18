const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  author: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  rating: {
    type: Number,
    default: 0
  },

  isFeatured: {
  type: Boolean,
  default: false
  },

  isPopular: {
  type: Boolean,
  default: false
}
})

const Book = mongoose.model('Book', bookSchema)

module.exports = Book