import { useEffect, useState } from 'react'
import React from 'react'
import './Home.css'
import BookCard from '../components/BookCard/BookCard'

const Home = () => {
  const [books, setBooks] = useState([])

useEffect(() => {
  fetch('http://localhost:5000/api/books')
    .then((response) => response.json())
    .then((data) => setBooks(data))
    .catch((error) => console.log(error))
}, [])

  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <h1>Your Next Favorite Book <span className="headOne">Is Waiting</span></h1>

          <p>
            Discover books you'll love, explore new favorites,and find your next great read.
          </p>

          <div className="hero-buttons">
            <div className="shop-button">
              <button>Shop Books</button>
            </div>
            <button>Join the Community</button>
          </div>
        </div>
      </section>

      <section className="featured-books">
        <div className="section-heading">
          <h2>Featured Books</h2>
          <p>A handpicked selection of titles you'll love this week.</p>
       </div>

        <div className="book-list">
          {books
           .filter((book) => book.isFeatured)
           .map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      </section>

      <section className="popular-books">
       <div className="section-heading">
         <h2>Popular Books</h2>
         <p>Discover books that readers are loving right now.</p>
       </div>
       
       <div className="book-list">
       {books
        .filter((book) => book.isPopular)
        .map((book) => (
          <BookCard key={book._id} book={book} />
        ))}
        </div>
     </section>

     <section className="genres">
       <div className="section-heading">
         <h2>Browse by Genre</h2>
         <p>Explore books by the genres you love.</p>
       </div>

       <div className="genre-list">
         <button className='genre-mystery'>Mystery</button>
         <button className='genre-fantasy'>Fantasy</button>
         <button className='genre-history'>History</button>
         <button className='genre-scifi'>Science Fiction</button>
         <button className='genre-horror'>Horror</button>
         <button className='genre-self-help'>Self-Help</button>
         <button className='genre-biography'>Biography</button>
       </div>
      </section>

      <section className="book-finder-cta">
        <div className="cta-content">
          <h2>Not Sure What to Read?</h2>

          <p>
           Find your next favorite book based on your reading preferences.
         </p>

         <button>Find My Next Book</button>
        </div>
     </section>

    </div>
  )
}

export default Home