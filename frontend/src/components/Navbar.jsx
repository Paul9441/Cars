export default function Navbar({
  page,
  totalCars,
  availableOnly,
  fuelType,
  mobileOpen,
  onNavigate,
  onToggleAvailableFilter,
  onToggleEcoFilter,
  onAddCarClick,
  onCloseMobile,
}) {
  const isEcoActive = fuelType === 'electric,hybrid'

  function handleNav(target) {
    onNavigate(target)
    onCloseMobile()
  }

  function handleFilter(callback) {
    callback()
    onCloseMobile()
  }

  return (
    <nav
      id="primary-navigation"
      className={`navbar ${mobileOpen ? 'navbar-open' : ''}`}
      aria-label="Main navigation"
    >
      <ul className="nav-links">
        <li>
          <button
            type="button"
            className={`nav-link ${page === 'home' ? 'active' : ''}`}
            aria-current={page === 'home' ? 'page' : undefined}
            onClick={() => handleNav('home')}
          >
            Home
          </button>
        </li>
        <li>
          <button
            type="button"
            className={`nav-link ${page === 'inventory' && !availableOnly && !isEcoActive ? 'active' : ''}`}
            aria-current={page === 'inventory' ? 'page' : undefined}
            onClick={() => handleNav('inventory')}
          >
            Inventory
            <span className="nav-count">{totalCars}</span>
          </button>
        </li>
      </ul>

      <div className="nav-quick-filters" aria-label="Quick filters">
        <button
          type="button"
          className={`nav-chip ${page === 'inventory' && availableOnly ? 'active' : ''}`}
          aria-pressed={page === 'inventory' && availableOnly}
          onClick={() => handleFilter(onToggleAvailableFilter)}
        >
          Available
        </button>
        <button
          type="button"
          className={`nav-chip ${page === 'inventory' && isEcoActive ? 'active' : ''}`}
          aria-pressed={page === 'inventory' && isEcoActive}
          onClick={() => handleFilter(onToggleEcoFilter)}
        >
          Electric / Hybrid
        </button>
      </div>

      <button type="button" className="nav-cta" onClick={() => handleFilter(onAddCarClick)}>
        + Add Car
      </button>
    </nav>
  )
}
