const mongoose = require('mongoose')
const Book = require('./models/Book')
require('dotenv').config()

const books = [
  {
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    price: 900,
    image: '/books/the-silent-patient.jpg',
    category: 'Mystery',
    description: 'A psychological mystery about a woman who stops speaking after a shocking event.',
    rating: 4.5,
    isFeatured: true,
    isPopular: true
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 850,
    image: '/books/atomic-habits.jpg',
    category: 'Self-Help',
    description: 'A practical guide to building better habits and making lasting changes.',
    rating: 4.7,
    isFeatured: true,
    isPopular: false
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    price: 1200,
    image: '/books/the-hobbit.jpg',
    category: 'Fantasy',
    description: 'Bilbo Baggins joins an unexpected adventure across Middle-earth.',
    rating: 4.8,
    isFeatured: false,
    isPopular: true
  }
]

const seedBooks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    await Book.deleteMany()
    await Book.insertMany(books)

    console.log('Books added to MongoDB')
    process.exit()
  } catch (error) {
    console.log(error)
    process.exit(1)
  }
}

seedBooks()