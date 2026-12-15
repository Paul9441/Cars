import heroCarImage from '../assets/hero-car.jpg'

export default function HomePage({ cars, health, onNavigateInventory, onAddCarClick }) {
  const totalCars = cars.length
  const availableCars = cars.filter((car) => car.is_available)
  const ecoCars = cars.filter(
    (car) => car.fuel_type === 'electric' || car.fuel_type === 'hybrid'
  )
  const featuredCars = (availableCars.length > 0 ? availableCars : cars).slice(0, 3)

  return (
    <div className="home">
      <section className="hero">
        <img
          src={heroCarImage}
          alt="Metallic charcoal sports coupe parked in a minimalist showroom"
          className="hero-image"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-kicker">Cars Showroom &amp; Fleet</span>
          <h2>Drive What Moves You</h2>
          <p>
            Explore curated vehicles, inspect availability in real time, and manage your
            PostgreSQL-backed car inventory from one place.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn-hero-primary" onClick={onNavigateInventory}>
              Browse Inventory
            </button>
            <button type="button" className="btn-hero-secondary" onClick={onAddCarClick}>
              Add Vehicle
            </button>
          </div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Inventory overview">
        <div className="stat-card">
          <span className="stat-label">Total Vehicles</span>
          <strong className="stat-value">{totalCars}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Available Now</span>
          <strong className="stat-value">{availableCars.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Electric &amp; Hybrid</span>
          <strong className="stat-value">{ecoCars.length}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Backend Database</span>
          <strong className="stat-value">
            {health.status === 'ok' ? 'PostgreSQL' : 'Configured'}
          </strong>
        </div>
      </section>

      <section className="card featured-section">
        <div className="featured-header">
          <div>
            <h2>Featured Vehicles</h2>
            <p className="subtitle">Latest entries from your Django REST API</p>
          </div>
          <button type="button" className="btn-secondary" onClick={onNavigateInventory}>
            View All &rarr;
          </button>
        </div>

        {featuredCars.length === 0 ? (
          <div className="featured-empty">
            <p>
              No vehicles in inventory yet. Add your first car to see it showcased here.
            </p>
            <button type="button" className="btn-primary" onClick={onAddCarClick}>
              Add First Car
            </button>
          </div>
        ) : (
          <div className="car-grid">
            {featuredCars.map((car) => (
              <article key={car.id} className="car-item">
                <div className="car-item-top">
                  <div>
                    <h3>
                      {car.year} {car.make} {car.model}
                    </h3>
                    <p className="meta">
                      {car.fuel_type} · {car.transmission}
                      {car.color ? ` · ${car.color}` : ''}
                    </p>
                  </div>
                  <span className={`badge ${car.is_available ? 'badge-ok' : 'badge-sold'}`}>
                    {car.is_available ? 'Available' : 'Sold'}
                  </span>
                </div>
                <div className="car-stats">
                  <strong>${Number(car.price).toLocaleString()}</strong>
                  <span>{Number(car.mileage).toLocaleString()} mi</span>
                </div>
                {car.description && <p className="desc">{car.description}</p>}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
