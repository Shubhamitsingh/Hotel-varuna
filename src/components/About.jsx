import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Hotel Varuna</h2>
        <div className="about-content">
          <div className="about-text">
            <div className="about-badge">Since 1982</div>
            <h3>Welcome to the Heart of Varanasi</h3>
            <p>
              Nestled in the vibrant neighborhood of Sigra, Hotel Varuna has been 
              a beacon of hospitality in Varanasi for over four decades. Located at 
              22 Gulab Bagh, opposite Sigra Police Station, we offer a perfect blend 
              of traditional warmth and modern amenities.
            </p>
            <p>
              As a VNS Live Studio Design Hotel, we pride ourselves on providing 
              an authentic experience of Kashi (Benaras/Varanasi) - the spiritual 
              capital of India. Our hotel combines the rich cultural heritage of 
              this ancient city with contemporary comfort and style.
            </p>
            <div className="about-features">
              <div className="feature-item">
                <span className="feature-number">40+</span>
                <span className="feature-label">Years of Excellence</span>
              </div>
              <div className="feature-item">
                <span className="feature-number">Prime</span>
                <span className="feature-label">Location in Sigra</span>
              </div>
              <div className="feature-item">
                <span className="feature-number">24/7</span>
                <span className="feature-label">Service Available</span>
              </div>
            </div>
          </div>
          <a 
            href="#facilities"
            className="about-image-link"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('facilities').scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <div className="about-image">
              <img 
                src="https://www.hotelvaruna.com/WhatsApp%20Image%202024-09-06%20at%204.11.44%20PM%20(1).jpeg" 
                alt="Hotel Varuna Exterior"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800'
                }}
              />
              <div className="about-image-overlay">
                <span>View Facilities</span>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
