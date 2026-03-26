import React, { useState, useContext } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../api/axios'

export default function Signup(){
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    // Validate all fields
    if(!name.trim()){
      setError('Enter your full name')
      setLoading(false)
      return
    }
    if(!email.trim()){
      setError('Enter your email address')
      setLoading(false)
      return
    }
    if(!phoneNumber.trim()){
      setError('Enter your phone number')
      setLoading(false)
      return
    }
    if(!password.trim()){
      setError('Enter your password')
      setLoading(false)
      return
    }
    
    try {
      const res = await api.post('/auth/signup', { name, email, phone: phoneNumber, password })
      const data = res.data || {}
      const token = data.token
      const userObj = data.user
      if (!token || !userObj) {
        throw new Error('Invalid signup response')
      }
      login({ token, user: userObj })
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed')
    }
    
    setLoading(false)
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join our leathercraft community</p>
        </div>

        <div className="auth-form-container">
          <form onSubmit={handleSignup} className="auth-form">
            <div className="form-fields">
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-wrapper">
                  <span className="input-icon">👤</span>
                  <input
                    className="form-input"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={e=>setName(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <span className="input-icon">📧</span>
                  <input
                    className="form-input"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={e=>setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <div className="input-wrapper">
                  <span className="input-icon">📱</span>
                  <input
                    className="form-input"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phoneNumber}
                    onChange={e=>setPhoneNumber(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    className="form-input"
                    type="password"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={e=>setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button
                className="btn btn-primary auth-submit-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Creating Account...
                  </>
                ) : (
                  'Create Account'
                )}
              </button>
            </div>

            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                {error}
              </div>
            )}
          </form>

          <div className="auth-footer">
            Already have an account? <Link to="/login" className="auth-link">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
