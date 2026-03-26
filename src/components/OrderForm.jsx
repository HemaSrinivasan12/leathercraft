import React, { useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import api from '../api/axios'

export default function OrderForm({ product, cart, total, totalPrice, onClose, clearCart }) {

  const { user } = useContext(AuthContext)

  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('cod')

  const [submitted, setSubmitted] = useState(false)
  const [submittedOrderId, setSubmittedOrderId] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const finalTotal = total || totalPrice || (product ? product.price : 0)

  // ✅ FIXED HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const itemsForOrder = (cart && cart.length > 0
        ? cart
        : product
        ? [{ ...product, quantity: 1 }]
        : []
      ).map(item => {
        if (!item._id) {
          console.error("❌ Missing _id:", item)
          throw new Error("Invalid product ID")
        }

        return {
          productId: item._id,
          quantity: item.quantity || 1
        }
      })

      const orderData = {
        items: itemsForOrder,
        totalAmount: finalTotal,
        address,
        phone,
        paymentMethod: paymentMethod.toUpperCase()
      }

      console.log("📦 FINAL ORDER DATA:", orderData)

      const response = await api.post('/orders', orderData)

      const orderId =
        response.data?.data?._id ||
        response.data?._id ||
        ''

      setSubmittedOrderId(orderId)
      setSubmitted(true)

      if (clearCart) clearCart()

      setTimeout(() => {
        onClose && onClose()
      }, 2000)

    } catch (error) {
      console.error("❌ BACKEND ERROR:", error.response?.data || error.message)
      alert(error.response?.data?.message || "Failed to place order")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="order-form-overlay">
      <div className="order-form-modal">
        {submitted ? (
          <div className="order-success">
            <div className="success-icon">✅</div>
            <h3>Order Placed Successfully!</h3>
            <p>Order ID: <strong>{submittedOrderId}</strong></p>
            <p>You will receive a confirmation email shortly.</p>
          </div>
        ) : (
          <>
            <div className="order-form-header">
              <h2>Complete Your Order</h2>
              <button className="close-btn" onClick={onClose}>×</button>
            </div>

            <form onSubmit={handleSubmit} className="order-form">
              {/* ORDER SUMMARY */}
              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="order-items">
                  {cart && cart.length > 0 ? (
                    cart.map(item => (
                      <div key={item._id} className="order-item">
                        <div className="item-info">
                          <span className="item-name">{item.name}</span>
                          <span className="item-quantity">×{item.quantity}</span>
                        </div>
                        <span className="item-price">₹{item.price * item.quantity}</span>
                      </div>
                    ))
                  ) : product ? (
                    <div className="order-item">
                      <div className="item-info">
                        <span className="item-name">{product.name}</span>
                        <span className="item-quantity">×1</span>
                      </div>
                      <span className="item-price">₹{product.price}</span>
                    </div>
                  ) : null}
                </div>
                <div className="order-total">
                  <strong>Total: ₹{finalTotal}</strong>
                </div>
              </div>

              {/* CUSTOMER DETAILS */}
              <div className="form-section">
                <h3>Customer Details</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter your full name"
                      value={name || user?.name || ''}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="Enter your email"
                      value={email || user?.email || ''}
                      onChange={e => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="Enter your phone number"
                      value={phone || user?.phone || ''}
                      onChange={e => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter your city"
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Full Address *</label>
                  <textarea
                    className="form-input form-textarea"
                    placeholder="Enter your complete address"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    rows="3"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Pincode *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter pincode"
                    value={pincode}
                    onChange={e => setPincode(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* PAYMENT METHOD */}
              <div className="form-section">
                <h3>Payment Method</h3>
                <div className="payment-options">
                  <label className={`payment-option ${paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={e => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <div className="payment-icon">💰</div>
                      <div>
                        <div className="payment-title">Cash on Delivery</div>
                        <div className="payment-desc">Pay when you receive your order</div>
                      </div>
                    </div>
                  </label>
                  <label className={`payment-option ${paymentMethod === 'upi' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === 'upi'}
                      onChange={e => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <div className="payment-icon">📱</div>
                      <div>
                        <div className="payment-title">UPI Payment</div>
                        <div className="payment-desc">Pay using UPI apps</div>
                      </div>
                    </div>
                  </label>
                  <label className={`payment-option ${paymentMethod === 'card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={e => setPaymentMethod(e.target.value)}
                    />
                    <div className="payment-content">
                      <div className="payment-icon">💳</div>
                      <div>
                        <div className="payment-title">Card Payment</div>
                        <div className="payment-desc">Credit/Debit card</div>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={onClose}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      Placing Order...
                    </>
                  ) : (
                    `Place Order • ₹${finalTotal}`
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}