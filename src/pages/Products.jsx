import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { SHOP_PRODUCTS, SHOP_CATEGORIES } from '../data/shopProducts'

export default function Products() {

  const navigate = useNavigate()
  const location = useLocation()
  const { addToCart } = useContext(CartContext)

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // ✅ Handle URL params
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search)
    const cat = searchParams.get('cat')
    const search = searchParams.get('search')

    if (cat) setSelectedCategory(cat)
    if (search) setSearchQuery(search)
  }, [location])

  const products = SHOP_PRODUCTS
  const categories = SHOP_CATEGORIES

  // ✅ Filter products
  const filtered = products.filter(product => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory

    const matchesSearch =
      searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="products-page section">

      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px' }}>
        <h1>Shop Collection</h1>

        <div style={{ display: 'flex', gap: '10px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat)
                const params = new URLSearchParams()
                if (cat !== 'All') params.set('cat', cat)
                if (searchQuery) params.set('search', searchQuery)
                navigate(`/products?${params.toString()}`)
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* NO PRODUCTS */}
      {filtered.length === 0 && (
        <div style={{ textAlign: 'center' }}>
          <h3>No products found</h3>
        </div>
      )}

      {/* PRODUCTS GRID */}
      <div className="product-grid">

        {filtered.map(p => (
          <div
            className="product-card"
            key={p._id || p.id}   // ✅ FIX
            onClick={() => navigate(`/product/${p._id || p.id}`)} // ✅ FIX
          >

            <img
              src={p.image}
              alt={p.name}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />

            <h3>{p.name}</h3>
            <p>{p.category}</p>
            <h4>₹{p.price}</h4>

            {/* ✅ ENHANCED ADD TO CART BUTTON */}
            <button
              className="add-to-cart-btn"
              onClick={(e) => {
                e.stopPropagation()
                addToCart({
                  ...p,
                  _id: p._id || p.id
                })
              }}
            >
              <span className="btn-icon">🛒</span>
              <span className="btn-text">Add to Cart</span>
              <span className="btn-price">₹{p.price}</span>
            </button>

          </div>
        ))}

      </div>
    </div>
  )
}