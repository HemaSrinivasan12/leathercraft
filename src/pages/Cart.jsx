import React, { useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import OrderForm from '../components/OrderForm'
import OrderStatus from '../components/OrderStatus'
import { FaTrash, FaArrowLeft } from 'react-icons/fa'
import api from '../api/axios'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext)

  const [showCheckoutForm, setShowCheckoutForm] = useState(false)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const deliveryCharges = total > 100 ? 0 : 15

  // =========================
  // 📦 FETCH ORDERS
  // =========================
  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        if (!localStorage.getItem('token')) {
          setLoading(false)
          return
        }

        const response = await api.get('/orders/my')
        setOrders(response.data)
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserOrders()
  }, [])

  // =========================
  // 🛒 EMPTY CART
  // =========================
  if (cart.length === 0 && !showCheckoutForm) {
    return (
      <div className="container section" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2 style={{ fontSize: '32px', marginBottom: '20px' }}>Your Cart is Empty</h2>
        <p style={{ marginBottom: '30px', color: '#777' }}>
          Looks like you haven't added any products yet.
        </p>
        <button onClick={() => navigate('/products')} className="btn btn-primary">
          Start Shopping
        </button>
      </div>
    )
  }

  return (
    <div className="container section">

      {/* 🔙 Back */}
      <button
        onClick={() => navigate('/products')}
        style={{ marginBottom: '20px', background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <FaArrowLeft /> Continue Shopping
      </button>

      {!showCheckoutForm ? (
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>

          {/* 🛒 CART ITEMS */}
          <div style={{ flex: 1 }}>
            <h2>Shopping Cart</h2>

            {cart.map(item => (
              <div key={item._id} style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>

                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                />

                <div style={{ flex: 1 }}>
                  <h3>{item.name}</h3>
                  <p>₹{item.price} × {item.quantity}</p>

                  {/* 🔢 Quantity */}
                  <div>
                    <button
                      onClick={() => updateQuantity(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>

                    <span style={{ margin: '0 10px' }}>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  {/* ❌ Remove */}
                  <button
                    onClick={() => removeFromCart(item._id)}
                    style={{ color: 'red', marginTop: '10px' }}
                  >
                    <FaTrash /> Remove
                  </button>
                </div>

                <div>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>

              </div>
            ))}
          </div>

          {/* 💰 SUMMARY */}
          <div style={{ width: '300px', border: '1px solid #ddd', padding: '20px' }}>
            <h3>Order Summary</h3>

            <p>Subtotal: ₹{total}</p>
            <p>Shipping: {deliveryCharges === 0 ? 'Free' : `₹${deliveryCharges}`}</p>

            <hr />

            <h4>Total: ₹{total + deliveryCharges}</h4>

            <button
              onClick={() => setShowCheckoutForm(true)}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Proceed to Checkout
            </button>
          </div>

        </div>
      ) : (
        <OrderForm
          onClose={() => setShowCheckoutForm(false)}
          total={total + deliveryCharges}
          cart={cart}
          clearCart={clearCart}
        />
      )}

      {/* ========================= */}
      {/* 📦 ORDERS SECTION */}
      {/* ========================= */}
      <div style={{ marginTop: '50px' }}>
        <h2>Your Orders</h2>

        {loading ? (
          <p>Loading...</p>
        ) : orders.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          orders.map(order => (
            <div key={order._id} style={{ border: '1px solid #ddd', padding: '20px', marginBottom: '20px' }}>

              <h3>Order #{order._id}</h3>
              <p>Status: {order.status}</p>

              {order.items?.map((item, i) => (
                <div key={i} style={{ marginBottom: '10px' }}>
                  <p>
                    {item.product?.name} × {item.quantity}
                  </p>
                </div>
              ))}

              <h4>Total: ₹{order.totalAmount}</h4>

              <OrderStatus orderId={order._id} />

            </div>
          ))
        )}
      </div>

    </div>
  )
}