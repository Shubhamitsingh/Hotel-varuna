import React, { useState } from 'react'
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import './Gallery.css'

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  // Demo hotel interior images - using Unsplash for demo purposes
  const galleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      alt: 'Luxury Hotel Room',
      title: 'Elegant Room Interior',
      link: '#accommodation'
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      alt: 'Hotel Lobby',
      title: 'Grand Lobby',
      link: '#facilities'
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      alt: 'Hotel Restaurant',
      title: 'Fine Dining Restaurant',
      link: '#facilities'
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800',
      alt: 'Hotel Suite',
      title: 'Premium Suite',
      link: '#accommodation'
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      alt: 'Hotel Bar',
      title: 'The 3rd Floor Bar',
      link: '#facilities'
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      alt: 'Hotel Bathroom',
      title: 'Luxury Bathroom',
      link: '#accommodation'
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      alt: 'Hotel Event Hall',
      title: 'Banquet Hall',
      link: '#events'
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
      alt: 'Hotel Garden',
      title: 'Garden View',
      link: '#facilities'
    }
  ]

  const openLightbox = (index) => {
    setCurrentImage(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const handleImageClick = (link) => {
    if (link) {
      const element = document.querySelector(link)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <h2 className="section-title">Photo Gallery</h2>
        <p className="section-subtitle">
          Explore our beautiful hotel interiors and facilities through our photo gallery
        </p>
        
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div 
              key={image.id} 
              className="gallery-item"
              onClick={() => handleImageClick(image.link)}
            >
              <div className="gallery-image-wrapper">
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="gallery-image"
                  onClick={(e) => {
                    e.stopPropagation()
                    openLightbox(index)
                  }}
                />
                <div className="gallery-overlay">
                  <div className="gallery-info">
                    <h4>{image.title}</h4>
                    <span className="gallery-link-hint">Click to explore</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {lightboxOpen && (
          <div className="lightbox" onClick={closeLightbox}>
            <button className="lightbox-close" onClick={closeLightbox}>
              <FaTimes />
            </button>
            <button 
              className="lightbox-nav lightbox-prev" 
              onClick={(e) => {
                e.stopPropagation()
                prevImage()
              }}
            >
              <FaChevronLeft />
            </button>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img 
                src={galleryImages[currentImage].src} 
                alt={galleryImages[currentImage].alt}
                className="lightbox-image"
              />
              <div className="lightbox-info">
                <h3>{galleryImages[currentImage].title}</h3>
                <a 
                  href={galleryImages[currentImage].link}
                  className="btn btn-primary"
                  onClick={(e) => {
                    e.stopPropagation()
                    closeLightbox()
                    handleImageClick(galleryImages[currentImage].link)
                  }}
                >
                  View Details
                </a>
              </div>
            </div>
            <button 
              className="lightbox-nav lightbox-next" 
              onClick={(e) => {
                e.stopPropagation()
                nextImage()
              }}
            >
              <FaChevronRight />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Gallery
