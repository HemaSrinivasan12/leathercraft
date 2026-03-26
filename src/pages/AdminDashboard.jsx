import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import OrderManagement from '../components/OrderManagement'
import { FaBox, FaUsers, FaChartLine, FaSignOutAlt, FaShoppingBag, FaClipboardList } from 'react-icons/fa'

export default function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    deliveredOrders: 0
  })
  const navigate = useNavigate()

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get('/orders')
        setOrders(response.data)
        calculateStats(response.data)
      } catch (error) {
        console.error('Error fetching orders:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  const calculateStats = (ordersData) => {
    const totalOrders = ordersData.length
    const totalRevenue = ordersData.reduce((sum, order) => sum + (order.totalAmount || order.total || 0), 0)
    const pendingOrders = ordersData.filter(order => order.status === 'Pending' || order.status === 'Processing').length
    const deliveredOrders = ordersData.filter(order => order.status === 'Delivered').length

    setStats({
      totalOrders,
      totalRevenue,
      pendingOrders,
      deliveredOrders
    })
  }

  const handleStatusUpdate = (orderId, newStatus) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        (order.orderId || order._id) === orderId ? { ...order, status: newStatus } : order
      )
    )
    calculateStats(orders.map(order => 
      (order.orderId || order._id) === orderId ? { ...order, status: newStatus } : order
    ))
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('token')
    navigate('/login')
  }

  const getStatusColor = (status) => {
    const colors = {
      'Pending': '#28a745',
      'Processing': '#17a2b8',
      'Shipped': '#007bff',
      'Delivered': '#6f42c1',
      'Cancelled': '#dc3545'
    }
    return colors[status] || '#6c757d'
  }

  if (loading) {
    return (
      <div className="container section" style={{ textAlign: 'center', padding: '100px' }}>
        <div className="loading-spinner">Loading admin dashboard...</div>
      </div>
    )
  }

  return (
    <div className="admin-dashboard">
      {/* Navigation */}
      <div className="admin-nav">
        <div className="admin-nav-content">
          <a href="/admin" className="nav-item active">
            <FaChartLine className="nav-icon" />
            Dashboard
          </a>
          <a href="/products" className="nav-item">
            <FaShoppingBag className="nav-icon" />
            Products
          </a>
          <a href="/orders" className="nav-item">
            <FaClipboardList className="nav-icon" />
            Orders
          </a>
          <a href="/customers" className="nav-item">
            <FaUsers className="nav-icon" />
            Customers
          </a>
        </div>
      </div>

      {/* Header */}
      <div className="admin-header">
        <div className="admin-header-content">
          <h1>Admin Dashboard</h1>
          <button onClick={handleLogout} className="logout-btn">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <FaClipboardList />
          </div>
          <div className="stat-content">
            <h3>{stats.totalOrders}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <FaChartLine />
          </div>
          <div className="stat-content">
            <h3>₹{stats.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <FaBox />
          </div>
          <div className="stat-content">
            <h3>{stats.pendingOrders}</h3>
            <p>Pending Orders</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <FaUsers />
          </div>
          <div className="stat-content">
            <h3>{stats.deliveredOrders}</h3>
            <p>Delivered Orders</p>
          </div>
        </div>
      </div>

      {/* Orders Management */}
      <div className="orders-management">
        <div className="section-header">
          <h2>Recent Orders</h2>
          <div className="order-count">
            Showing {orders.length} orders
          </div>
        </div>
        
        {orders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">📦</div>
            <h3>No orders found</h3>
            <p>When customers place orders, they will appear here</p>
          </div>
        ) : (
          <div className="orders-table">
            <div className="table-header">
              <div>Order ID</div>
              <div>Customer</div>
              <div>Date</div>
              <div>Total</div>
              <div>Status</div>
              <div>Actions</div>
            </div>
            
            {orders.map(order => (
              <div key={order.orderId || order._id} className="order-row">
                <div className="order-id">
                  <strong>#{order.orderId || order._id}</strong>
                </div>
                <div className="customer-info">
                  <div>{order.customer || order.user?.name || 'Customer'}</div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {order.customerEmail || order.user?.email || '-'}
                  </div>
                </div>
                <div className="order-date">
                  {new Date(order.timestamp || order.createdAt).toLocaleDateString()}
                </div>
                <div className="order-total">
                  <strong>₹{order.totalAmount || order.total}</strong>
                </div>
                <div className="order-status">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="order-actions">
                  <OrderManagement 
                    orderId={order.orderId || order._id}
                    currentStatus={order.status}
                    onStatusUpdate={handleStatusUpdate}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
