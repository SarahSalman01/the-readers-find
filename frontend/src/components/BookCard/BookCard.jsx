import React from 'react'
import './BookCard.css'

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <img src={book.image} alt={book.title} />

      <h3>{book.title}</h3>
      <p>{book.author}</p>
      <p>Rs. {book.price}</p>
      <p>Rating: {book.rating}</p>
    </div>
  )
}

export default BookCard