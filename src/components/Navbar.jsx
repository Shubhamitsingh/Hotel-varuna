import React, { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaFacebook, FaTripadvisor } from 'react-icons/fa'
import './Navbar.css'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Rooms', href: '#accommodation' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Offers', href: '#offers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Events', href: '#events' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <img 
            src="https://www.hotelvaruna.com/logo.png" 
            alt="Hotel Varuna Logo" 
            className="logo-img"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'block'
            }}
          />
          <span className="logo-text" style={{display: 'none'}}>HOTEL VARUNA</span>
          <span className="logo-subtitle">Since 1982</span>
        </div>

        <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          {menuItems.map((item, index) => (
            <li key={index}>
              <a 
                href={item.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="nav-link"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-social">
          <a 
            href="https://www.facebook.com/hotelvaruna" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook />
          </a>
          <a 
            href="https://www.tripadvisor.com/hotelvaruna" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="TripAdvisor"
          >
            <FaTripadvisor />
          </a>
        </div>

        <div 
          className="nav-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
