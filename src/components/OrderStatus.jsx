import React, { useState, useEffect } from 'react'
import api from '../api/axios'
import io from 'socket.io-client'

export default function OrderStatus({ orderId }) {
  const [orderStatus, setOrderStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [socket, setSocket] = useState(null)

  const statusSteps = [
    { key: 'pending', label: 'Order Confirmed', icon: '✅' },
    { key: 'processing', label: 'Processing', icon: '📦' },
    { key: 'shipped', label: 'Shipped', icon: '🚚' },
    { key: 'delivered', label: 'Delivered', icon: '📬' },
    { key: 'completed', label: 'Completed', icon: '🎉' },
    { key: 'cancelled', label: 'Cancelled', icon: '❌' }
  ]

  useEffect(() => {
    const fetchOrderStatus = async () => {
      try {
        const response = await api.get(`/orders/${orderId}/status`)
        setOrderStatus(response.data.status)
      } catch (error) {
        console.error('Error fetching order status:', error)
      } finally {
        setLoading(false)
      }
    }

    // Initialize Socket.IO for real-time updates
    const newSocket = io('http://localhost:5000')
    setSocket(newSocket)

    // Listen for order status updates
    newSocket.on('orderStatusUpdate', (data) => {
      if (data.orderId === orderId) {
        setOrderStatus(data.status)
      }
    })

    if (orderId) {
      fetchOrderStatus()
    }

    return () => {
      newSocket.close()
    }
  }, [orderId])

  if (loading) {
    return <div className="loading-spinner">Loading order status...</div>
  }

  const getCurrentStepIndex = () => {
    return statusSteps.findIndex(step => step.key === orderStatus)
  }

  const currentStepIndex = getCurrentStepIndex()

  const getStatusColor = (index) => {
    if (orderStatus === 'cancelled') {
      return index === currentStepIndex ? '#f44336' : '#ccc'
    }
    return index <= currentStepIndex ? '#4caf50' : '#ccc'
  }

  return (
    <div className="order-status-container" style={{ marginTop: '20px' }}>
      <h4 style={{ marginBottom: '15px', color: '#6d4c41' }}>Order Status Updates</h4>
      <div className="status-timeline" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        {statusSteps.map((step, index) => (
          <div key={step.key} className="status-step" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
            <div 
              className={`status-icon`} 
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: getStatusColor(index),
                color: 'white',
                fontSize: '16px',
                marginBottom: '8px',
                transition: 'all 0.3s ease'
              }}
            >
              {step.icon}
            </div>
            <div 
              className="status-label" 
              style={{
                fontSize: '12px',
                textAlign: 'center',
                color: index <= currentStepIndex ? '#333' : '#999',
                fontWeight: index === currentStepIndex ? 'bold' : 'normal'
              }}
            >
              {step.label}
            </div>
            {index < statusSteps.length - 1 && (
              <div 
                className={`status-line`} 
                style={{
                  position: 'absolute',
                  top: '20px',
                  left: '50%',
                  width: '100%',
                  height: '2px',
                  background: getStatusColor(index),
                  zIndex: -1,
                  transform: 'translateX(50%)'
                }}
              />
            )}
          </div>
        ))}
      </div>
      <div style={{
        marginTop: '15px',
        padding: '10px',
        background: orderStatus === 'cancelled' ? '#ffebee' : '#e8f5e8',
        borderRadius: '4px',
        textAlign: 'center',
        color: orderStatus === 'cancelled' ? '#c62828' : '#2e7d32'
      }}>
        <strong>Current Status: </strong>{statusSteps[currentStepIndex]?.label || orderStatus}
      </div>
    </div>
  )
}
