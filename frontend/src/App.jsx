import { useCallback, useEffect, useRef, useState } from 'react'
import { createCar, deleteCar, fetchCars, updateCar } from './api/carsApi'
import Header from './components/Header'
import HomePage from './components/HomePage'
import RegisterModal from './components/RegisterModal'
import './App.css'

const INITIAL_FORM = {
  make: '',
  model: '',
  year: new Date().getFullYear(),
  price: '',
  mileage: 0,
  fuel_type: 'petrol',
  transmission: 'automatic',
  color: '',
  description: '',
  is_available: true,
}

const FUEL_OPTIONS = [
  { value: '', label: 'All Fuel Types' },
  { value: 'electric,hybrid', label: 'Electric & Hybrid' },
  { value: 'petrol', label: 'Petrol' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'electric', label: 'Electric' },
  { value: 'hybrid', label: 'Hybrid' },
]

function getPageFromHash() {
  return window.location.hash === '#/inventory' ? 'inventory' : 'home'
}

export default function App() {
  const [page, setPage] = useState(getPageFromHash)
  const [cars, setCars] = useState([])
  const [search, setSearch] = useState('')
  const [fuelType, setFuelType] = useState('')
  const [availableOnly, setAvailableOnly] = useState(false)
  const [form, setForm] = useState(INITIAL_FORM)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [registerOpen, setRegisterOpen] = useState(false)
  const [registeredUser, setRegisteredUser] = useState(null)
  const makeInputRef = useRef(null)

  useEffect(() => {
    function handleHashChange() {
      setPage(getPageFromHash())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  function navigateTo(nextPage, focusForm = false) {
    const targetHash = nextPage === 'inventory' ? '#/inventory' : '#/'
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash
    }
    setPage(nextPage)
    if (focusForm) {
      setTimeout(() => makeInputRef.current?.focus(), 50)
    }
  }

  const loadData = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const carsData = await fetchCars({ search, fuelType, availableOnly })
      setCars(carsData)
    } catch (err) {
      setError(err.message || 'Failed to load cars from backend API.')
    } finally {
      setLoading(false)
    }
  }, [search, fuelType, availableOnly])

  useEffect(() => {
    loadData()
  }, [loadData])

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function startEdit(car) {
    setEditingId(car.id)
    setForm({
      make: car.make,
      model: car.model,
      year: car.year,
      price: car.price,
      mileage: car.mileage,
      fuel_type: car.fuel_type,
      transmission: car.transmission,
      color: car.color || '',
      description: car.description || '',
      is_available: car.is_available,
    })
  }

  function resetForm() {
    setEditingId(null)
    setForm(INITIAL_FORM)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const payload = {
        ...form,
        year: Number(form.year),
        mileage: Number(form.mileage || 0),
        price: Number(form.price).toFixed(2),
      }
      if (editingId) {
        await updateCar(editingId, payload)
      } else {
        await createCar(payload)
      }
      resetForm()
      await loadData()
    } catch (err) {
      setError(err.message || 'Unable to save car.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id) {
    setError('')
    try {
      await deleteCar(id)
      if (editingId === id) resetForm()
      await loadData()
    } catch (err) {
      setError(err.message || 'Unable to delete car.')
    }
  }

  async function handleToggleAvailable(car) {
    setError('')
    try {
      await updateCar(car.id, { is_available: !car.is_available })
      await loadData()
    } catch (err) {
      setError(err.message || 'Unable to update availability.')
    }
  }

  function handleToggleAvailableFilter() {
    setAvailableOnly((prev) => (page === 'inventory' ? !prev : true))
    navigateTo('inventory')
  }

  function handleToggleEcoFilter() {
    setFuelType((prev) =>
      page === 'inventory' && prev === 'electric,hybrid' ? '' : 'electric,hybrid'
    )
    navigateTo('inventory')
  }

  return (
    <div className="app-shell">
      <Header
        page={page}
        totalCars={cars.length}
        availableOnly={availableOnly}
        fuelType={fuelType}
        registeredUser={registeredUser}
        onNavigate={(nextPage) => {
          if (nextPage === 'inventory') {
            setAvailableOnly(false)
            setFuelType('')
          }
          navigateTo(nextPage)
        }}
        onToggleAvailableFilter={handleToggleAvailableFilter}
        onToggleEcoFilter={handleToggleEcoFilter}
        onAddCarClick={() => navigateTo('inventory', true)}
        onOpenRegister={() => setRegisterOpen(true)}
      />

      <RegisterModal
        open={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onRegistered={(user) => setRegisteredUser(user)}
      />

      <div className="page">
        {error && page === 'inventory' && <div className="alert">{error}</div>}

        {page === 'home' ? (
          <HomePage
            cars={cars}
            onNavigateInventory={() => navigateTo('inventory')}
            onAddCarClick={() => navigateTo('inventory', true)}
          />
        ) : (
        <main className="layout">
          <section className="card form-card">
            <h2>{editingId ? 'Edit Car' : 'Add New Car'}</h2>
            <form onSubmit={handleSubmit} className="car-form">
              <div className="grid-2">
                <label>
                  Make
                  <input
                    ref={makeInputRef}
                    name="make"
                    value={form.make}
                    onChange={handleChange}
                    placeholder="Toyota"
                    required
                  />
                </label>
                <label>
                  Model
                  <input
                    name="model"
                    value={form.model}
                    onChange={handleChange}
                    placeholder="Camry"
                    required
                  />
                </label>
              </div>

              <div className="grid-3">
                <label>
                  Year
                  <input
                    type="number"
                    name="year"
                    min="1886"
                    max="2100"
                    value={form.year}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label>
                  Price ($)
                  <input
                    type="number"
                    name="price"
                    min="1"
                    step="0.01"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="28500"
                    required
                  />
                </label>
                <label>
                  Mileage
                  <input
                    type="number"
                    name="mileage"
                    min="0"
                    value={form.mileage}
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="grid-3">
                <label>
                  Fuel Type
                  <select name="fuel_type" value={form.fuel_type} onChange={handleChange}>
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </label>
                <label>
                  Transmission
                  <select name="transmission" value={form.transmission} onChange={handleChange}>
                    <option value="automatic">Automatic</option>
                    <option value="manual">Manual</option>
                  </select>
                </label>
                <label>
                  Color
                  <input
                    name="color"
                    value={form.color}
                    onChange={handleChange}
                    placeholder="Midnight Black"
                  />
                </label>
              </div>

              <label>
                Description
                <textarea
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Condition, trim level, service history..."
                />
              </label>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  name="is_available"
                  checked={form.is_available}
                  onChange={handleChange}
                />
                Available for sale
              </label>

              <div className="actions">
                <button type="submit" className="btn-primary" disabled={submitting}>
                  {submitting ? 'Saving...' : editingId ? 'Update Car' : 'Add Car'}
                </button>
                {editingId && (
                  <button type="button" className="btn-secondary" onClick={resetForm}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="card list-card">
            <div className="list-header">
              <h2>Inventory ({cars.length})</h2>
              <div className="filters">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search make, model, color..."
                />
                <select value={fuelType} onChange={(e) => setFuelType(e.target.value)}>
                  {FUEL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={`filter-toggle ${availableOnly ? 'active' : ''}`}
                  aria-pressed={availableOnly}
                  onClick={() => setAvailableOnly((prev) => !prev)}
                >
                  Available
                </button>
              </div>
            </div>

            {loading ? (
              <p className="empty">Loading inventory...</p>
            ) : cars.length === 0 ? (
              <p className="empty">No cars found. Add a vehicle using the form.</p>
            ) : (
              <div className="car-grid">
                {cars.map((car) => (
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

                    <div className="item-actions">
                      <button type="button" className="btn-small" onClick={() => startEdit(car)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-small"
                        onClick={() => handleToggleAvailable(car)}
                      >
                        Mark {car.is_available ? 'Sold' : 'Available'}
                      </button>
                      <button
                        type="button"
                        className="btn-small btn-danger"
                        onClick={() => handleDelete(car.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
        )}
      </div>
    </div>
  )
}
