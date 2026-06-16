import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar">
    {/* Logo */}
    <div className="logo">
      🛍️ ShopZone
    </div>

    {/* Links */}
    <ul className="nav-links">
     <Link to="/"> <li>
        <a href="#">Home</a>
      </li>
      </Link>


      <Link to="/cart">
      <li>
        <a href="#">Cart 🛒</a>
      </li>
      </Link>
    </ul>
  </nav>
  )
}

export default Navbar
