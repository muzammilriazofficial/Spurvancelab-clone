'use client'

import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/courses', label: 'Courses' },
  { href: '/internships', label: 'Internships' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="nav">
          <Link href="/" className="logo ">Spurvance Labs</Link>
          
          {/* Desktop Navigation */}
          <div className="desktop-menu">  
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="nav-link"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div>   <Link href="/donate" className="donate-btn">
              Donate
            </Link></div>
          
          {/* Mobile Menu Button */}
          <div className="menu-button-container">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="menu-button"
              aria-label="Toggle menu"
            >
              {/* Hamburger Icon */}
            <svg 
              className="menu-icon" 
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu Drawer */}
        <div 
          className={`${isMenuOpen ? 'mobile-menu-mobile' : 'hidden'} mobile-menu-wrapper`}
        >
          <nav className="mobile-nav">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="mobile-nav-link"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-donate-section">
            <Link 
              href="/donate" 
              className="donate-btn-mobile"
            >
              Donate
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}