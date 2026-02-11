import React, { useState, useEffect } from 'react'
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import './Testimonials.css'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      location: 'Delhi, India',
      rating: 5,
      text: 'Amazing experience! The hotel has a perfect blend of traditional hospitality and modern amenities. The staff was extremely helpful and the location is perfect for exploring Varanasi.',
      image: 'https://i.pravatar.cc/150?img=12'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      location: 'London, UK',
      rating: 5,
      text: 'Hotel Varuna exceeded all expectations! The rooms are clean, comfortable, and beautifully decorated. The restaurant food was delicious and the bar has a great atmosphere.',
      image: 'https://i.pravatar.cc/150?img=47'
    },
    {
      id: 3,
      name: 'Amit Sharma',
      location: 'Mumbai, India',
      rating: 5,
      text: 'Perfect stay for our family vacation. The hotel staff went above and beyond to make our stay comfortable. The facilities are top-notch and the location is very convenient.',
      image: 'https://i.pravatar.cc/150?img=33'
    },
    {
      id: 4,
      name: 'Emily Chen',
      location: 'Singapore',
      rating: 5,
      text: 'The best hotel experience in Varanasi! The VNS Live Studio events were fantastic, and the 3rd Floor Bar is a must-visit. Highly recommend Hotel Varuna for anyone visiting the city.',
      image: 'https://i.pravatar.cc/150?img=51'
    },
    {
      id: 5,
      name: 'Priya Patel',
      location: 'Ahmedabad, India',
      rating: 5,
      text: 'We hosted our wedding at Hotel Varuna and it was absolutely perfect! The banquet hall was beautiful, the food was excellent, and the event coordination was flawless.',
      image: 'https://i.pravatar.cc/150?img=20'
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <h2 className="section-title">What Our Guests Say</h2>
        <p className="section-subtitle">
          Don't just take our word for it - hear from our satisfied guests
        </p>
        
        <div className="testimonials-wrapper">
          <button className="testimonial-nav testimonial-prev" onClick={prevTestimonial}>
            <FaChevronLeft />
          </button>
          
          <div className="testimonials-container">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`testimonial-card ${index === currentIndex ? 'active' : ''} ${
                  index === currentIndex - 1 || (currentIndex === 0 && index === testimonials.length - 1)
                    ? 'prev'
                    : ''
                } ${
                  index === currentIndex + 1 || (currentIndex === testimonials.length - 1 && index === 0)
                    ? 'next'
                    : ''
                }`}
              >
                <div className="testimonial-content">
                  <FaQuoteLeft className="quote-icon" />
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="star-icon" />
                    ))}
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="author-image"
                    />
                    <div className="author-info">
                      <h4 className="author-name">{testimonial.name}</h4>
                      <p className="author-location">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="testimonial-nav testimonial-next" onClick={nextTestimonial}>
            <FaChevronRight />
          </button>
        </div>
        
        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
