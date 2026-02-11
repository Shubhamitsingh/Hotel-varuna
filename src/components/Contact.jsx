import React, { useState } from 'react'
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaFacebook, 
  FaTripadvisor,
  FaWhatsapp
} from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Form submission logic would go here
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">
          Get in touch with us for reservations, inquiries, or any assistance you need
        </p>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Address</h3>
              <p>
                22 Gulab Bagh, Sigra (सिगरा)<br />
                Opposite Sigra Police Station<br />
                Varanasi (वाराणसी) 221002<br />
                Uttar Pradesh, India
              </p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">
                <FaPhone />
              </div>
              <h3>Phone</h3>
              <p>
                <a href="tel:+915422987033">Landline: +91 542 2987033</a><br />
                <a href="tel:+917800040271">Mobile: +91 7800040271</a><br />
                <a href="tel:+916392000710">Mobile: +91 6392000710</a>
              </p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <h3>Email</h3>
              <p>
                <a href="mailto:ops@hotelvaruna.com">ops@hotelvaruna.com</a>
              </p>
            </div>
            
            <div className="info-card">
              <div className="info-icon">
                <FaWhatsapp />
              </div>
              <h3>WhatsApp</h3>
              <p>
                <a 
                  href="https://wa.me/917800040271" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Chat with us on WhatsApp
                </a>
              </p>
            </div>
            
            <div className="social-links">
              <a 
                href="https://www.facebook.com/hotelvaruna" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a 
                href="https://www.tripadvisor.com/hotelvaruna" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="TripAdvisor"
              >
                <FaTripadvisor />
              </a>
            </div>
          </div>
          
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 1234567890"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Your message..."
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary form-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.1234567890123!2d83.01234567890123!3d25.34567890123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDIwJzQ0LjQiTiA4M8KwMDAnNDQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: '15px' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Hotel Varuna Location"
          ></iframe>
        </div>
      </div>
    </section>
  )
}

export default Contact
