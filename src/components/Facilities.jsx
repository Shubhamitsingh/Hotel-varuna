import React from 'react'
import { 
  FaUtensils, 
  FaWineGlass, 
  FaMusic, 
  FaCamera,
  FaHeart,
  FaSwimmingPool,
  FaSpa,
  FaWifi,
  FaCar,
  FaConciergeBell
} from 'react-icons/fa'
import './Facilities.css'

const Facilities = () => {
  const facilities = [
    {
      icon: <FaUtensils />,
      title: 'Restaurants & Dining',
      description: 'Enjoy delicious cuisine with 15-20% discount on all restaurant orders',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600',
      link: '#gallery'
    },
    {
      icon: <FaWineGlass />,
      title: 'The 3rd Floor Bar',
      description: 'Stock Exchange Bar - Perfect place to unwind and socialize',
      image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600',
      link: '#gallery'
    },
    {
      icon: <FaMusic />,
      title: 'VNS Live Studio',
      description: 'Experience live music and entertainment at our studio',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600',
      link: '#events'
    },
    {
      icon: <FaHeart />,
      title: 'Weddings & Banquets',
      description: 'Host your special events in our elegant banquet halls',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600',
      link: '#events'
    },
    {
      icon: <FaCamera />,
      title: 'Roll Gully',
      description: 'Capture your memories with our photography services',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600',
      link: '#gallery'
    },
    {
      icon: <FaConciergeBell />,
      title: '24/7 Services',
      description: 'Round-the-clock room service, concierge, and support',
      image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600',
      link: '#contact'
    },
    {
      icon: <FaWifi />,
      title: 'High-Speed WiFi',
      description: 'Complimentary high-speed internet throughout the hotel',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
      link: '#accommodation'
    },
    {
      icon: <FaCar />,
      title: 'Parking & Transportation',
      description: 'Convenient parking and transportation assistance available',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600',
      link: '#contact'
    }
  ]

  const handleFacilityClick = (link) => {
    if (link) {
      const element = document.querySelector(link)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section id="facilities" className="facilities section">
      <div className="container">
        <h2 className="section-title">Hotel Facilities</h2>
        <p className="section-subtitle">
          Discover our world-class amenities designed to make your stay memorable
        </p>
        
        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div 
              key={index} 
              className="facility-card"
              onClick={() => handleFacilityClick(facility.link)}
            >
              <div className="facility-image-wrapper">
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  className="facility-image"
                />
                <div className="facility-overlay">
                  <div className="facility-icon">
                    {facility.icon}
                  </div>
                </div>
              </div>
              <div className="facility-content">
                <h3 className="facility-title">{facility.title}</h3>
                <p className="facility-description">{facility.description}</p>
                <span className="facility-link-hint">Click to explore →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Facilities
