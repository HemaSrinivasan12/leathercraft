import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext'
import { FaSearch, FaUser, FaShoppingBag, FaBars, FaTimes } from 'react-icons/fa'

export default function Header(){
  const { user, logout } = useContext(AuthContext)
  const { cart } = useContext(CartContext)
  const navigate = useNavigate()
  const [showProfile, setShowProfile] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setShowSearch(false)
      setSearchQuery('')
    }
  }

  const handleSearchInputChange = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    
    // Real-time search as user types (optional enhancement)
    if (value.trim()) {
      navigate(`/products?search=${encodeURIComponent(value.trim())}`, { replace: false })
    }
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Mobile Menu Icon (Visible on small screens) */}
        <div className="mobile-menu-btn" style={{ display: 'none' }}>
            <FaBars />
        </div>

        {/* Logo */}
        <Link to="/" className="logo">
          Leather<span>Craft</span>
        </Link>

        {/* Main Navigation */}
        <nav className="nav-menu">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/products" className="nav-link">Shop All</Link>
            <Link to="/products?cat=Bags" className="nav-link">Bags</Link>
            <Link to="/products?cat=Wallets" className="nav-link">Wallets</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            <Link to="/feedback" className="nav-link">Feedback</Link>
        </nav>

        {/* Right Icons */}
        <div className="header-icons">
            <button className="icon-btn" aria-label="Search" onClick={() => setShowSearch(!showSearch)}>
                <FaSearch size={18} />
            </button>
            
            {/* Search Bar */}
            {showSearch && (
                <div className="search-bar-container">
                    <form onSubmit={handleSearch} className="search-form">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={handleSearchInputChange}
                            className="search-input"
                            autoFocus
                        />
                        <button type="submit" className="search-submit-btn">
                            <FaSearch size={16} />
                        </button>
                        <button 
                            type="button" 
                            className="search-close-btn"
                            onClick={() => {
                                setShowSearch(false)
                                setSearchQuery('')
                            }}
                        >
                            <FaTimes size={16} />
                        </button>
                    </form>
                </div>
            )}
            
            {user ? (
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <div style={{ position: 'relative' }}>
                        <FaUser size={18} color="#3E2723" style={{ cursor: 'pointer' }} onClick={() => setShowProfile(!showProfile)} />
                        {showProfile && (
                            <div style={{ 
                                position: 'absolute', 
                                top: '30px', 
                                right: '0', 
                                background: 'white', 
                                border: '1px solid #ccc', 
                                borderRadius: '5px', 
                                padding: '10px',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                                minWidth: '200px',
                                zIndex: 1000
                            }}>
                                <div style={{ marginBottom: '10px', fontWeight: 'bold' }}>{user.name}</div>
                                <div style={{ marginBottom: '10px', fontSize: '12px', color: '#666' }}>{user.email}</div>
                                <button 
                                    onClick={() => { navigate('/profile'); setShowProfile(false); }}
                                    style={{ 
                                        display: 'block', 
                                        width: '100%', 
                                        padding: '5px', 
                                        textAlign: 'left', 
                                        border: 'none', 
                                        background: '#f5f5f5', 
                                        cursor: 'pointer',
                                        marginBottom: '5px',
                                        borderRadius: '3px'
                                    }}
                                >
                                    Edit Profile
                                </button>
                                <button 
                                    onClick={handleLogout}
                                    style={{ 
                                        display: 'block', 
                                        width: '100%', 
                                        padding: '5px', 
                                        textAlign: 'left', 
                                        border: 'none', 
                                        background: '#f5f5f5', 
                                        cursor: 'pointer',
                                        borderRadius: '3px'
                                    }}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <Link to="/login" className="icon-btn" aria-label="Login">
                    <FaUser size={18} />
                </Link>
            )}

            <Link to="/cart" className="icon-btn" aria-label="Cart">
                <FaShoppingBag size={18} />
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </Link>
        </div>
      </div>
    </header>
  )
}
