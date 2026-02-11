import React, { useState, useEffect } from 'react'
import { FaArrowUp, FaWhatsapp, FaPhone } from 'react-icons/fa'
import './ScrollToTop.css'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
      {isVisible && (
        <button className="scroll-to-top" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}
      
      <div className="floating-actions">
        <a 
          href="https://wa.me/917800040271" 
          target="_blank" 
          rel="noopener noreferrer"
          className="floating-btn whatsapp-btn"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
          <span className="floating-tooltip">Chat on WhatsApp</span>
        </a>
        
        <a 
          href="tel:+915422987033" 
          className="floating-btn phone-btn"
          aria-label="Call"
        >
          <FaPhone />
          <span className="floating-tooltip">Call Us</span>
        </a>
      </div>
    </>
  )
}

export default ScrollToTop
