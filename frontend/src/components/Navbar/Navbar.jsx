import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import './Navbar.css'
import {Search, ShoppingCart, User } from 'lucide-react'

import logo from '../../assets/the-readers-find-logo.png'

const Navbar = () => {

  const [showCategories, setShowCategories] = useState(false)

  return (
    <div className="navbar">
      <div className="nav-logo">
        <Link to="/"> <img src={logo} alt="The Reader's Find logo" /> </Link>
      </div>
      <ul className="nav-menu">
        <li><NavLink to="/books">Shop</NavLink></li>

        <li className="categories">
          <NavLink to="/categories">Categories</NavLink>
          <span className={showCategories ? 'arrow rotate' : 'arrow'} 
          onClick={() => setShowCategories(!showCategories)} > ⌄ </span>

          {showCategories && (
             <div className="category-dropdown">
            <Link to="/books?category=fiction" onClick={() => setShowCategories(false)}> Fiction </Link>
            <Link to="/books?category=mystery" onClick={() => setShowCategories(false)}> Mystery </Link>
            <Link to="/books?category=horror" onClick={() => setShowCategories(false)}>Horror</Link>
            <Link to="/books?category=fantasy" onClick={() => setShowCategories(false)}>Fantasy</Link>
            <Link to="/books?category=science-fiction" onClick={() => setShowCategories(false)}>Science Fiction</Link>
            <Link to="/books?category=non-fiction" onClick={() => setShowCategories(false)}>Non-Fiction</Link>
            <Link to="/books?category=self-help" onClick={() => setShowCategories(false)}>Self-Help</Link>
            <Link to="/books?category=biography" onClick={() => setShowCategories(false)}>Biography</Link>
            <Link to="/books?category=history" onClick={() => setShowCategories(false)}>History</Link>
            <Link to="/books?category=young-adult" onClick={() => setShowCategories(false)}>Young Adult</Link>
           </div>
        )}
        </li>

        <li><NavLink to="/community">Community</NavLink></li>
        
      </ul>
      <div className="nav-login-cart">
         <Search />
          <div className="nav-cart">
             <ShoppingCart />
             <div className="nav-cart-count">0</div>
          </div>
         <User />
      </div>
    </div>
  )
}

export default Navbar
