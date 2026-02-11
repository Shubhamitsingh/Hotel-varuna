import React from 'react'
import { FaCalendarAlt, FaUsers, FaMusic, FaHeart } from 'react-icons/fa'
import './Events.css'

const Events = () => {
  const events = [
    {
      icon: <FaHeart />,
      title: 'Weddings',
      description: 'Make your special day unforgettable with our elegant wedding venues and comprehensive wedding planning services.',
      features: ['Elegant Banquet Halls', 'Catering Services', 'Decoration & Setup', 'Photography Services']
    },
    {
      icon: <FaUsers />,
      title: 'Corporate Events',
      description: 'Host your business meetings, conferences, and corporate gatherings in our professional event spaces.',
      features: ['Conference Rooms', 'Audio-Visual Equipment', 'Catering Options', 'Professional Setup']
    },
    {
      icon: <FaMusic />,
      title: 'Live Entertainment',
      description: 'Experience the vibrant culture of Varanasi with live music and entertainment at VNS Live Studio.',
      features: ['Live Music Performances', 'Cultural Events', 'Entertainment Shows', 'Bar & Lounge']
    },
    {
      icon: <FaCalendarAlt />,
      title: 'Special Occasions',
      description: 'Celebrate birthdays, anniversaries, and other special moments in our beautifully designed spaces.',
      features: ['Custom Decorations', 'Special Menus', 'Event Planning', 'Memorable Experiences']
    }
  ]

  return (
    <section id="events" className="events section">
      <div className="container">
        <h2 className="section-title">Events & Celebrations</h2>
        <p className="section-subtitle">
          Create unforgettable memories with our exceptional event hosting services
        </p>
        
        <div className="events-grid">
          {events.map((event, index) => (
            <div key={index} className="event-card">
              <div className="event-header">
                <div className="event-icon">
                  {event.icon}
                </div>
                <h3 className="event-title">{event.title}</h3>
              </div>
              <p className="event-description">{event.description}</p>
              <ul className="event-features">
                {event.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="btn btn-secondary event-inquire-btn">
                Inquire Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Events
