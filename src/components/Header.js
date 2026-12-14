'use client';

import { useState } from 'react';

export default function Header({ activePage = 'home' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="figma-navbar-container py-3">
      <div className="container-fluid px-3 px-xl-5">

        {/* Desktop Header Layout matching Figma */}
        <div className="d-none d-lg-flex align-items-center justify-content-between">

          {/* Left Navigation Menu Block */}
          <div className="d-flex flex-column align-items-stretch flex-grow-1 pe-3 pe-xl-4">
            <nav className="d-flex align-items-center justify-content-between pb-2">
              <a href="/" className={`figma-nav-item ${activePage === 'home' ? 'active' : ''}`}>Home</a>
              <a href="/my-story" className={`figma-nav-item ${activePage === 'my-story' ? 'active' : ''}`}>My Story</a>
              <a href="/books" className={`figma-nav-item ${activePage === 'books' ? 'active' : ''}`}>Books</a>
              <a href="https://www.etsy.com/in-en/shop/CanvasandQuotations?etsrc=sdt" target="_blank" rel="noopener noreferrer" className="figma-nav-item">Canvas & Quotations</a>
              <a href="/poems-articles" className={`figma-nav-item ${activePage === 'poems-articles' ? 'active' : ''}`}>Poems & Articles</a>
            </nav>
            {/* Horizontal Divider Line extending under Left Menu */}
            <div className="nav-horizontal-divider"></div>
          </div>

          {/* Center Brand Logo */}
          <a 
            href="/" 
            className="navbar-logo-wrap px-3 px-xl-4 d-flex justify-content-center align-items-center text-decoration-none"
            style={{ 
              zIndex: 10,
              position: 'relative'
            }}
          >
            <img 
              src="/images/Logo.svg" 
              alt="Monika Chugh" 
              style={{ height: '70px', width: 'auto' }}
            />
          </a>

          {/* Right Navigation Menu Block */}
          <div className="d-flex flex-column align-items-stretch flex-grow-1 ps-3 ps-xl-4">
            <nav className="d-flex align-items-center justify-content-between pb-2">
              <a href="/blogs" className={`figma-nav-item ${activePage === 'blogs' ? 'active' : ''}`}>Blogs</a>
              <a href="/little-pauses" className={`figma-nav-item ${activePage === 'little-pauses' ? 'active' : ''}`}>Little Pauses</a>
              <a href="/press-room" className={`figma-nav-item ${activePage === 'press-room' ? 'active' : ''}`}>Press Room</a>
              <a href="/events" className={`figma-nav-item ${activePage === 'events' ? 'active' : ''}`}>Events</a>
              <a href="https://www.aarogini.com/arogini-in-action/" target="_blank" rel="noopener noreferrer" className="figma-nav-item">Ārogini</a>
              <a href="/contact" className={`figma-nav-item ${activePage === 'contact' ? 'active' : ''}`}>Contact</a>
            </nav>
            {/* Horizontal Divider Line extending under Right Menu */}
            <div className="nav-horizontal-divider"></div>
          </div>

        </div>

        {/* Mobile & Tablet Header Layout */}
        <div className="d-flex d-lg-none align-items-center justify-content-between py-2">
          <a href="/" className="text-decoration-none">
            <img src="/images/Logo.svg" alt="Monika Chugh" style={{ height: '48px', width: 'auto' }} />
          </a>

          <button
            className="btn p-1 border-0 text-dark fs-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="d-lg-none mt-3 p-4 bg-white rounded-3 shadow-sm border border-cream">
            <div className="d-flex flex-column gap-3">
              <a href="/" className={`figma-nav-item py-1 ${activePage === 'home' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="/my-story" className={`figma-nav-item py-1 ${activePage === 'my-story' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>My Story</a>
              <a href="/books" className={`figma-nav-item py-1 ${activePage === 'books' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Books</a>
              <a href="/blogs" className={`figma-nav-item py-1 ${activePage === 'blogs' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Blogs</a>
              <a href="/little-pauses" className={`figma-nav-item py-1 ${activePage === 'little-pauses' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Little Pauses</a>
              <a href="https://www.etsy.com/in-en/shop/CanvasandQuotations?etsrc=sdt" target="_blank" rel="noopener noreferrer" className="figma-nav-item py-1" onClick={() => setMobileMenuOpen(false)}>Canvas & Quotations</a>
              <a href="/poems-articles" className={`figma-nav-item py-1 ${activePage === 'poems-articles' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Poems & Articles</a>
              <a href="/press-room" className={`figma-nav-item py-1 ${activePage === 'press-room' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Press Room</a>
              <a href="/events" className={`figma-nav-item py-1 ${activePage === 'events' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Events</a>
              <a href="https://www.aarogini.com/arogini-in-action/" target="_blank" rel="noopener noreferrer" className="figma-nav-item py-1" onClick={() => setMobileMenuOpen(false)}>Ārogini</a>
              <a href="/contact" className={`figma-nav-item py-1 ${activePage === 'contact' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
