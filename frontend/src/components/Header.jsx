import { useState } from 'react'
import Navbar from './Navbar'

export default function Header({ page, totalCars, health, onNavigate, onAddCarClick }) {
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
          <span className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 13l1.8-4.5A2 2 0 0 1 8.65 7.2h6.7a2 2 0 0 1 1.85 1.3L19 13" />
              <path d="M3 13h18v4a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H6v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4z" />
              <circle cx="7" cy="14.5" r="0.8" fill="currentColor" />
              <circle cx="17" cy="14.5" r="0.8" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-text">
            <strong>Cars</strong>
            <small>Showroom &amp; Fleet</small>
          </span>
        </button>

        <Navbar
          page={page}
          totalCars={totalCars}
          mobileOpen={mobileOpen}
          onNavigate={onNavigate}
          onAddCarClick={onAddCarClick}
          onCloseMobile={() => setMobileOpen(false)}
        />

        <div className="header-right">
          <div className={`status-pill status-${health.status}`}>
            <span className="dot" />
            <span className="status-label">
              {health.status === 'ok'
                ? `API Online (${health.database})`
                : health.status === 'checking'
                  ? 'Checking API...'
                  : 'API / DB Offline'}
            </span>
          </div>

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
      </div>
    </header>
  )
}
