import React, { useState } from 'react'
import api from '../api/axios'

export default function OrderManagement({ orderId, currentStatus, onStatusUpdate }) {
  const [status, setStatus] = useState(currentStatus || '')
  const [loading, setLoading] = useState(false)

  const statusOptions = [
    { value: 'Pending', label: 'Pending', color: '#28a745' },
    { value: 'Processing', label: 'Processing', color: '#17a2b8' },
    { value: 'Shipped', label: 'Shipped', color: '#007bff' },
    { value: 'Delivered', label: 'Delivered', color: '#6f42c1' },
    { value: 'Cancelled', label: 'Cancelled', color: '#dc3545' }
  ]

  const handleStatusChange = async (newStatus) => {
    setLoading(true)
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus })
      setStatus(newStatus)
      onStatusUpdate(orderId, newStatus)
    } catch (error) {
      console.error('Error updating order status:', error)
      alert('Failed to update order status')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const option = statusOptions.find(opt => opt.value === status)
    return option ? option.color : '#6c757d'
  }

  return (
    <div className="order-management-container">
      <h4>Order Management</h4>
      <div className="current-status">
        <span className="status-label">Current Status:</span>
        <span 
          className="status-badge"
          style={{ backgroundColor: getStatusColor(status) }}
        >
          {statusOptions.find(opt => opt.value === status)?.label || 'Unknown'}
        </span>
      </div>
      
      <div className="status-options">
        <h5>Update Status:</h5>
        <div className="status-buttons">
          {statusOptions.map(option => (
            <button
              key={option.value}
              className={`status-btn ${status === option.value ? 'active' : ''}`}
              onClick={() => handleStatusChange(option.value)}
              disabled={loading}
              style={{
                backgroundColor: status === option.value ? option.color : '#f8f9fa',
                color: status === option.value ? 'white' : '#333',
                borderColor: option.color
              }}
            >
              {loading ? 'Updating...' : option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
