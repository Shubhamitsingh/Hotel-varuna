import React from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { 
  FaBed, 
  FaSnowflake, 
  FaBath, 
  FaUtensils, 
  FaConciergeBell,
  FaWifi,
  FaLock,
  FaUmbrellaBeach
} from 'react-icons/fa'
import './Accommodation.css'

const Accommodation = () => {
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.1 })
  
  const rooms = [
    {
      id: 1,
      name: 'Superior Room',
      size: '175 sq ft',
      bed: 'Queen Bed',
      image: 'https://www.hotelvaruna.com/WhatsApp%20Image%202024-09-06%20at%204.10.37%20PM.jpeg',
      features: [
        'Extra Bed on Request',
        'Air Conditioned',
        'Attached Bath',
        '24 Hours hot water',
        '24 Hours In-room dining',
        'Laundry service',
        'Mini bar / Hairdryer / Locker',
        'Exclusive Access to Clubs',
        '15% Restaurant Discount'
      ],
      note: 'Old Wing, without elevator',
      discount: '15%'
    },
    {
      id: 2,
      name: 'Superior Room',
      size: '200 sq ft',
      bed: 'Queen Bed',
      image: 'https://www.hotelvaruna.com/WhatsApp%20Image%202024-09-06%20at%204.10.37%20PM.jpeg',
      features: [
        'Extra Bed on Request',
        'Air Conditioned',
        'Attached Bath',
        '24 Hours hot water',
        '24 Hours In-room dining',
        'Laundry service',
        'Mini bar / Hairdryer / Locker',
        'Exclusive Access to Clubs',
        '15% Restaurant Discount'
      ],
      note: 'New Wing, with elevator',
      discount: '15%'
    },
    {
      id: 3,
      name: 'Executive Room',
      size: '240 sq ft',
      bed: 'King Bed',
      image: 'https://www.hotelvaruna.com/WhatsApp%20Image%202024-09-06%20at%204.11.45%20PM.jpeg',
      features: [
        'Extra Bed on Request',
        'Air Conditioned',
        'Attached Bath',
        '24 Hours hot water',
        '24 Hours In room dining',
        'Laundry service',
        'Garden facing',
        'Mini bar / Hairdryer / Locker',
        'Exclusive Access to Clubs',
        '20% Restaurant/Club Discount'
      ],
      note: '',
      discount: '20%'
    },
    {
      id: 4,
      name: 'Premier Room',
      size: '240 sq ft',
      bed: 'King Bed',
      image: 'https://www.hotelvaruna.com/WhatsApp%20Image%202024-09-06%20at%204.11.45%20PM.jpeg',
      features: [
        'Extra Bed on Request',
        'Air Conditioned',
        'Attached Bath',
        '24 Hours hot water',
        '24 Hours In room dining',
        'Laundry service',
        'Garden facing',
        'Mini bar / Hairdryer / Locker',
        'Exclusive Access to Clubs',
        '20% Restaurant/Club Discount'
      ],
      note: '',
      discount: '20%'
    }
  ]

  return (
    <section id="accommodation" ref={ref} className={`accommodation section ${isVisible ? 'visible' : ''}`}>
      <div className="container">
        <h2 className="section-title">Our Accommodation</h2>
        <p className="section-subtitle">
          Choose from our range of elegantly designed rooms, each offering 
          comfort and luxury in the heart of Varanasi
        </p>
        
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room.id} className="room-card">
              <a 
                href="#contact" 
                className="room-image-link"
                onClick={(e) => {
                  e.preventDefault()
                  window.location.href = '#contact'
                  window.scrollTo({ top: document.getElementById('contact').offsetTop - 80, behavior: 'smooth' })
                }}
              >
                <div className="room-image-container">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="room-image"
                    onError={(e) => {
                      // Fallback to demo hotel interior images
                      const demoImages = [
                        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
                        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
                        'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
                        'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800'
                      ]
                      e.target.src = demoImages[room.id - 1] || demoImages[0]
                    }}
                  />
                  <div className="room-badge">{room.discount} Discount</div>
                  <div className="image-overlay">
                    <span className="view-details">Click to Book</span>
                  </div>
                </div>
              </a>
              
              <div className="room-content">
                <h3 className="room-name">{room.name}</h3>
                <div className="room-specs">
                  <span className="spec-item">
                    <FaUmbrellaBeach /> {room.size}
                  </span>
                  <span className="spec-item">
                    <FaBed /> {room.bed}
                  </span>
                </div>
                
                <div className="room-features">
                  <h4>Room Features:</h4>
                  <ul>
                    {room.features.map((feature, index) => (
                      <li key={index}>
                        <span className="feature-icon">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {room.note && (
                  <div className="room-note">
                    <small>* {room.note}</small>
                  </div>
                )}
                
                <button className="btn btn-primary room-book-btn">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Accommodation
