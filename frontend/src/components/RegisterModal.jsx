import { useEffect, useState } from 'react'
import { registerUser } from '../api/carsApi'

const INITIAL_REGISTER_FORM = {
  full_name: '',
  username: '',
  email: '',
  password: '',
  confirm_password: '',
}

export default function RegisterModal({ open, onClose, onRegistered }) {
  const [form, setForm] = useState(INITIAL_REGISTER_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [createdUser, setCreatedUser] = useState(null)

  useEffect(() => {
    if (!open) return undefined
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleClose() {
    setError('')
    setCreatedUser(null)
    setForm(INITIAL_REGISTER_FORM)
    onClose()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (form.password !== form.confirm_password) {
      setError('Passwords do not match.')
      return
    }

    setSubmitting(true)
    try {
      const user = await registerUser({
        full_name: form.full_name,
        username: form.username,
        email: form.email,
        password: form.password,
      })
      setCreatedUser(user)
      setForm(INITIAL_REGISTER_FORM)
      onRegistered?.(user)
    } catch (err) {
      setError(err.message || 'Unable to register account.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="register-modal-title">Create Account</h2>
            <p className="modal-subtitle">Register to manage your Cars showroom account</p>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close registration form"
            onClick={handleClose}
          >
            &times;
          </button>
        </div>

        {createdUser ? (
          <div className="modal-success">
            <p>
              Account created for <strong>@{createdUser.username}</strong> ({createdUser.email}).
            </p>
            <div className="actions">
              <button type="button" className="btn-primary" onClick={handleClose}>
                Done
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCreatedUser(null)}
              >
                Register Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="car-form">
            {error && <div className="alert modal-alert">{error}</div>}

            <label>
              Full Name
              <input
                name="full_name"
                value={form.full_name}
                onChange={handleChange}
                placeholder="Alex Rivera"
                autoFocus
              />
            </label>

            <label>
              Username
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="alexrivera"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="alex@example.com"
                required
              />
            </label>

            <div className="grid-2">
              <label>
                Password
                <input
                  type="password"
                  name="password"
                  minLength={8}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  required
                />
              </label>
              <label>
                Confirm Password
                <input
                  type="password"
                  name="confirm_password"
                  minLength={8}
                  value={form.confirm_password}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  required
                />
              </label>
            </div>

            <div className="actions">
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Creating Account...' : 'Register'}
              </button>
              <button type="button" className="btn-secondary" onClick={handleClose}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
