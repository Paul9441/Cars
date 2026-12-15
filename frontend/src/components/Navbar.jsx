export default function Navbar({
  page,
  totalCars,
  mobileOpen,
  onNavigate,
  onAddCarClick,
  onCloseMobile,
}) {
  function handleNav(target) {
    onNavigate(target)
    onCloseMobile()
  }

  function handleAddCar() {
    onAddCarClick()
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
            className={`nav-link ${page === 'inventory' ? 'active' : ''}`}
            aria-current={page === 'inventory' ? 'page' : undefined}
            onClick={() => handleNav('inventory')}
          >
            Inventory
            <span className="nav-count">{totalCars}</span>
          </button>
        </li>
      </ul>

      <button type="button" className="nav-cta" onClick={handleAddCar}>
        + Add Car
      </button>
    </nav>
  )
}
