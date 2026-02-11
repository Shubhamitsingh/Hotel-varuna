import React, { useEffect, useRef } from 'react'
import './ParallaxSection.css'

const ParallaxSection = ({ children, speed = 0.5 }) => {
  const ref = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const scrolled = window.pageYOffset
        const rate = scrolled * speed
        ref.current.style.transform = `translateY(${rate}px)`
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  return (
    <div ref={ref} className="parallax-element">
      {children}
    </div>
  )
}

export default ParallaxSection
