import React from 'react'
import { FaGift, FaCalendarAlt, FaPercent, FaHotel } from 'react-icons/fa'
import './SpecialOffers.css'

const SpecialOffers = () => {
  const offers = [
    {
      id: 1,
      icon: <FaGift />,
      title: 'Early Bird Special',
      discount: '20% OFF',
      description: 'Book 30 days in advance and save 20% on your stay',
      validUntil: 'Valid until Dec 2024',
      badge: 'Popular',
      color: 'gold'
    },
    {
      id: 2,
      icon: <FaCalendarAlt />,
      title: 'Weekend Getaway',
      discount: '15% OFF',
      description: 'Special weekend rates with complimentary breakfast',
      validUntil: 'Every Friday-Sunday',
      badge: 'Limited',
      color: 'primary'
    },
    {
      id: 3,
      icon: <FaPercent />,
      title: 'Extended Stay',
      discount: '25% OFF',
      description: 'Stay 7+ nights and enjoy 25% discount plus free laundry',
      validUntil: 'All year round',
      badge: 'Best Value',
      color: 'accent'
    },
    {
      id: 4,
      icon: <FaHotel />,
      title: 'Group Booking',
      discount: '30% OFF',
      description: 'Book 5+ rooms and get 30% discount with event space',
      validUntil: 'Available now',
      badge: 'Exclusive',
      color: 'gold'
    }
  ]

  return (
    <section id="offers" className="special-offers section">
      <div className="container">
        <h2 className="section-title">Special Offers & Promotions</h2>
        <p className="section-subtitle">
          Unlock exclusive deals and make your stay even more memorable
        </p>
        
        <div className="offers-grid">
          {offers.map((offer) => (
            <div key={offer.id} className={`offer-card offer-${offer.color}`}>
              <div className="offer-badge">{offer.badge}</div>
              <div className="offer-icon-wrapper">
                <div className="offer-icon">{offer.icon}</div>
              </div>
              <div className="offer-content">
                <h3 className="offer-title">{offer.title}</h3>
                <div className="offer-discount">{offer.discount}</div>
                <p className="offer-description">{offer.description}</p>
                <div className="offer-validity">
                  <small>{offer.validUntil}</small>
                </div>
                <button className="btn btn-primary offer-btn">
                  Book Now
                </button>
              </div>
              <div className="offer-decoration"></div>
            </div>
          ))}
        </div>
        
        <div className="offers-cta">
          <p>Want to know about more exclusive offers?</p>
          <a href="#contact" className="btn btn-secondary">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default SpecialOffers
