import React from 'react'
import { FaFacebook, FaTripadvisor, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img 
                src="https://www.hotelvaruna.com/logo.png" 
                alt="Hotel Varuna Logo"
                className="footer-logo-img"
                onError={(e) => {
                  e.target.style.display = 'none'
                }}
              />
              <h3>HOTEL VARUNA</h3>
              <p className="footer-tagline">Since 1982</p>
              <p className="footer-description">
                A VNS Live Studio Design Hotel in the heart of Varanasi, 
                offering authentic experiences and warm hospitality.
              </p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#accommodation">Rooms</a></li>
              <li><a href="#facilities">Facilities</a></li>
              <li><a href="#events">Events</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <FaMapMarkerAlt />
                <span>22 Gulab Bagh, Sigra, Varanasi 221002</span>
              </li>
              <li>
                <FaPhone />
                <span>+91 542 2987033</span>
              </li>
              <li>
                <FaEnvelope />
                <span>ops@hotelvaruna.com</span>
              </li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="footer-social">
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
            <div className="footer-legal">
              <a href="#terms">Terms & Conditions</a>
              <a href="#privacy">Privacy Policy</a>
              <a href="#cancellation">Cancellation Policy</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Hotel Varuna. All rights reserved.</p>
          <p>www.hotelvaruna.com</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
