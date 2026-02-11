import React, { useEffect } from 'react'
import { FaTimes } from 'react-icons/fa'
import './MobileMenu.css'

const MobileMenu = ({ isOpen, onClose, menuItems }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <>
      <div 
        className={`mobile-menu-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />
      <nav className={`mobile-menu ${isOpen ? 'active' : ''}`}>
        <button className="mobile-menu-close" onClick={onClose}>
          <FaTimes />
        </button>
        <ul className="mobile-menu-list">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a 
                href={item.href}
                onClick={onClose}
                className="mobile-menu-link"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export default MobileMenu
