import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard/BookCard'
import './Books.css'

const Books = () => {
  const [searchParams] = useSearchParams()
  const category = searchParams.get('category')

  const [books, setBooks] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/books')
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.log(error))
  }, [])

  const filteredBooks = category
    ? books.filter((book) => book.category === category)
    : books

  return (
    <div className="books-page">
      <div className="books-heading">
        <h1>Books</h1>

        {category && (
          <>
            <h2>{category} Books</h2>
            <p>Explore our collection of {category} books.</p>
          </>
        )}
      </div>

      <div className="book-list">
        {filteredBooks.map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
      </div>
    </div>
  )
}

export default Books