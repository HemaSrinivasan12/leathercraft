import React, { useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import OrderForm from '../components/OrderForm'
import ProductFeedback from '../components/ProductFeedback'
import { FaStar, FaShieldAlt, FaTruck } from 'react-icons/fa'
import { SHOP_PRODUCTS } from '../data/shopProducts'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useContext(CartContext)
  const [showOrderForm, setShowOrderForm] = useState(false)

  const product = SHOP_PRODUCTS.find((p) => String(p.id) === String(id))

  if (!product) {
    return (
      <div style={{padding: '50px', textAlign: 'center'}}>
        <h1>Product Not Found</h1>
        <button onClick={() => navigate('/')} className="btn btn-primary">Back to Home</button>
      </div>
    )
  }

  return (
    <div className="container section">
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '50px'}}>
            
            {/* Left: Image */}
            <div style={{flex: '1 1 500px'}}>
                <div style={{background: '#f9f9f9', padding: '40px', borderRadius: '8px', display: 'flex', justifyContent: 'center'}}>
                    <img src={product.image} alt={product.name} style={{maxWidth: '100%', maxHeight: '500px', objectFit: 'contain'}} />
                </div>
            </div>

            {/* Right: Details */}
            <div style={{flex: '1 1 400px'}}>
                <div style={{fontSize: '14px', color: '#8D6E63', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px'}}>
                    {product.category}
                </div>
                
                <h1 style={{fontSize: '36px', fontFamily: 'Playfair Display, serif', marginBottom: '15px', color: '#3E2723'}}>
                    {product.name}
                </h1>

                <div style={{display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px'}}>
                    <span style={{fontSize: '28px', color: '#C5A059', fontWeight: 'bold'}}>₹{product.price}</span>
                    <div style={{display: 'flex', color: '#FFD700'}}>
                        <FaStar /><FaStar /><FaStar /><FaStar /><FaStar style={{color: '#ddd'}} />
                        <span style={{color: '#999', fontSize: '14px', marginLeft: '5px'}}>(4.8/5)</span>
                    </div>
                </div>

                <p style={{fontSize: '16px', lineHeight: '1.8', color: '#555', marginBottom: '40px'}}>
                    {product.description}
                </p>

                <div style={{display: 'flex', gap: '20px', marginBottom: '40px'}}>
                    <button 
                        onClick={() => { addToCart(product); alert('Added to cart'); }} 
                        className="btn btn-outline"
                        style={{flex: 1, padding: '15px'}}
                    >
                        Add to Cart
                    </button>
                    <button 
                        onClick={() => setShowOrderForm(true)}
                        className="btn btn-primary"
                        style={{flex: 1, padding: '15px'}}
                    >
                        Buy Now
                    </button>
                </div>

                <div style={{borderTop: '1px solid #eee', paddingTop: '30px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                    <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                        <FaShieldAlt size={24} color="#8D6E63" />
                        <div>
                            <div style={{fontWeight: 'bold', fontSize: '14px'}}>Genuine Leather</div>
                            <div style={{fontSize: '12px', color: '#777'}}>100% Authentic Material</div>
                        </div>
                    </div>
                    <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                        <FaTruck size={24} color="#8D6E63" />
                        <div>
                            <div style={{fontWeight: 'bold', fontSize: '14px'}}>Free Shipping</div>
                            <div style={{fontSize: '12px', color: '#777'}}>On orders over ₹1000</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {showOrderForm && (
            <OrderForm 
                product={product} 
                onClose={() => setShowOrderForm(false)} 
                totalPrice={product.price}
            />
        )}

        <ProductFeedback productId={product.id} productName={product.name} />
    </div>
  )
}
