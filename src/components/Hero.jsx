import React from 'react'
import { FaArrowDown } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero">
      <a 
        href="#accommodation" 
        className="hero-background-link"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('accommodation').scrollIntoView({ behavior: 'smooth' })
        }}
      >
        <div className="hero-background">
          <img 
            src="https://static.wixstatic.com/media/37e7c9_b7ac666f92294dac924e689b88cdd6f0~mv2.jpeg/v1/fill/w_1920,h_796,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/37e7c9_b7ac666f92294dac924e689b88cdd6f0~mv2.jpeg" 
            alt="Luxury Hotel Varuna Varanasi"
            className="hero-image"
            loading="eager"
            onError={(e) => {
              // Fallback to another luxurious hotel image
              e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80&auto=format&fit=crop'
            }}
          />
          <div className="hero-overlay"></div>
          <div className="hero-click-hint">Click to View Rooms</div>
        </div>
      </a>
      
      <div className="hero-content">
        <div className="hero-badge">A VNS LIVE STUDIO DESIGN HOTEL</div>
        <h1 className="hero-title">
          <span className="hero-title-main">Kashi - Benaras - Varanasi</span>
          <span className="hero-title-sub">Hotel Varuna</span>
        </h1>
        <p className="hero-description">
          Experience the timeless charm of Varanasi at Hotel Varuna. 
          Since 1982, we've been welcoming guests to the spiritual heart of India 
          with warm hospitality and modern comfort.
        </p>
        <div className="hero-buttons">
          <a href="#accommodation" className="btn btn-primary">
            Book a Room
          </a>
          <a href="#contact" className="btn btn-secondary">
            Contact Us
          </a>
        </div>
        <div className="hero-scroll">
          <FaArrowDown className="scroll-icon" />
        </div>
      </div>
    </section>
  )
}

export default Hero
