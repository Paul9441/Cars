const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (response.status === 204) {
    return null
  }

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message =
      data.detail ||
      Object.entries(data)
        .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(', ') : val}`)
        .join(' | ') ||
      `Request failed (${response.status})`
    throw new Error(message)
  }
  return data
}

export function fetchCars({ search = '', fuelType = '', availableOnly = false } = {}) {
  const params = new URLSearchParams()
  if (search) params.set('search', search)
  if (fuelType) params.set('fuel_type', fuelType)
  if (availableOnly) params.set('is_available', 'true')
  const query = params.toString()
  return request(`/cars/${query ? `?${query}` : ''}`)
}

export function createCar(payload) {
  return request('/cars/', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateCar(id, payload) {
  return request(`/cars/${id}/`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function deleteCar(id) {
  return request(`/cars/${id}/`, {
    method: 'DELETE',
  })
}

export function registerUser(payload) {
  return request('/auth/register/', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
