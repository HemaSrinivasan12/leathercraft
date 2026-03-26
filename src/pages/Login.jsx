import React, { useContext, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import api from '../api/axios'

export default function Login(){
  const { login, logout, user } = useContext(AuthContext)
  const [loginType, setLoginType] = useState('user') // 'user' | 'admin'
  const [identifier, setIdentifier] = useState('') // email or phone
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    if (loginType === 'admin') {
      // Admin login with email and password
      if (!identifier.trim() || !password.trim()) {
        setError('Enter admin email and password')
        setLoading(false)
        return
      }
      
      try {
        const res = await api.post('/auth/admin-login', { email: identifier, password })
        const data = res.data || {}
        const token = data.token
        const adminUser = data.user
        if (!token || !adminUser) {
          throw new Error('Invalid admin login response')
        }
        login({ token, user: adminUser })
        navigate('/admin')
      } catch (err) {
        setError(err?.response?.data?.message || 'Admin login failed')
      }
    } else {
      // User login with email and password
      if (!name.trim() || !identifier.trim() || !password.trim()) {
        setError('Enter name, email and password')
        setLoading(false)
        return
      }
      
      try {
        const res = await api.post('/auth/login', { name, email: identifier, password, phone: phoneNumber })
        const data = res.data || {}
        const token = data.token
        const userObj = data.user
        if (!token || !userObj) {
          throw new Error('Invalid login response')
        }
        login({ token, user: userObj })
        navigate('/')
      } catch (err) {
        setError(err?.response?.data?.message || 'Login failed')
      }
    }
    
    setLoading(false)
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1 className="auth-title">{loginType === 'admin' ? 'Admin Portal' : 'Welcome Back'}</h1>
          <p className="auth-subtitle">
            {loginType === 'admin' ? 'Access the admin dashboard' : 'Sign in to your account'}
          </p>
        </div>
        {user && (
          <div className="user-info-card">
            <div className="user-avatar">👤</div>
            <div className="user-details">
              <h3>Signed in as {user.name || user.email}</h3>
              <p>{user.email}</p>
            </div>
            <button className="btn btn-outline" onClick={() => { logout(); navigate('/login') }}>
              Logout
            </button>
          </div>
        )}

        {!user && (
          <div className="auth-form-container">
            {/* Login Type Selector */}
            <div className="auth-tabs">
              <button
                className={`auth-tab ${loginType === 'user' ? 'active' : ''}`}
                onClick={() => setLoginType('user')}
              >
                User Login
              </button>
              <button
                className={`auth-tab ${loginType === 'admin' ? 'active' : ''}`}
                onClick={() => setLoginType('admin')}
              >
                Admin Login
              </button>
            </div>

            {/* Password Login Form */}
            <form onSubmit={handleLogin} className="auth-form">
              {loginType === 'user' ? (
                /* User Password Login */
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
                        value={identifier}
                        onChange={e=>setIdentifier(e.target.value)}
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
                        placeholder="Enter your password"
                        value={password}
                        onChange={e=>setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Admin Password Login */
                <div className="form-fields">
                  <div className="form-group">
                    <label>Admin Email</label>
                    <div className="input-wrapper">
                      <span className="input-icon">👑</span>
                      <input
                        className="form-input"
                        type="email"
                        placeholder="Enter admin email address"
                        value={identifier}
                        onChange={e=>setIdentifier(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Admin Password</label>
                    <div className="input-wrapper">
                      <span className="input-icon">🔐</span>
                      <input
                        className="form-input"
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={e=>setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>
              )}
              <div className="form-actions">
                <button
                  className="btn btn-primary auth-submit-btn"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner"></span>
                      Signing in...
                    </>
                  ) : (
                    'Sign In'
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
              {loginType === 'user' ? (
                <div>
                  Don't have an account? <Link to="/signup" className="auth-link">Create Account</Link>
                </div>
              ) : (
                <div>
                  User Login? <button
                    className="auth-link-btn"
                    onClick={() => setLoginType('user')}
                  >
                    Click here
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
