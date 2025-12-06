"use client";
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      background: scrolled ? 'rgba(15, 23, 42, 0.9)' : 'rgba(15, 23, 42, 0.7)',
      backdropFilter: 'blur(20px)',
      zIndex: 1000,
      padding: '1rem 2rem'
    }}>
      <div style={{maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <button onClick={() => scrollTo('hero')} style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#1A73E8', background: 'none', border: 'none', cursor: 'pointer'}}>
          Laptop Marketplace
        </button>
        <div style={{display: 'flex', gap: '2rem'}}>
          {['Hero', 'Features', 'About', 'Contact'].map(section => (
            <button key={section} onClick={() => scrollTo(section.toLowerCase())} style={{color: '#e2e8f0', background: 'none', border: 'none', cursor: 'pointer'}}>
              {section}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}