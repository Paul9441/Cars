import { useState } from 'react'
import logoImage from '../assets/logo.jpg'
import Navbar from './Navbar'

export default function Header({
  page,
  totalCars,
  availableOnly,
  fuelType,
  onNavigate,
  onToggleAvailableFilter,
  onToggleEcoFilter,
  onAddCarClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          type="button"
          className="brand"
          onClick={() => {
            onNavigate('home')
            setMobileOpen(false)
          }}
        >
          <img src={logoImage} alt="Cars logo" className="brand-logo" />
          <span className="brand-text">
            <strong>Cars</strong>
            <small>Showroom &amp; Fleet</small>
          </span>
        </button>

        <Navbar
          page={page}
          totalCars={totalCars}
          availableOnly={availableOnly}
          fuelType={fuelType}
          mobileOpen={mobileOpen}
          onNavigate={onNavigate}
          onToggleAvailableFilter={onToggleAvailableFilter}
          onToggleEcoFilter={onToggleEcoFilter}
          onAddCarClick={onAddCarClick}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <button
          type="button"
          className="menu-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>
    </header>
  )
}
