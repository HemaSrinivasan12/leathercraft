import React, { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import ProductManagement from './ProductManagement'
import OrderManagement from './OrderManagement'

export default function AdminDashboard(){
	const [activeTab, setActiveTab] = useState('dashboard')
	const [notifications, setNotifications] = useState(0)

	useEffect(() => {
		const socket = io('http://localhost:5000')
		socket.on('newOrder', () => {
			setNotifications(n => n + 1)
		})
		return () => socket.disconnect()
	}, [])

	return (
		<div>
			<h1 className="page-title">Admin Dashboard</h1>

			<div className="admin-tabs">
				<button
					className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
					onClick={() => setActiveTab('dashboard')}
				>
					Dashboard
				</button>
				<button
					className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
					onClick={() => setActiveTab('products')}
				>
					Products
				</button>
				<button
					className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
					onClick={() => setActiveTab('orders')}
				>
					Orders {notifications > 0 && <span className="notification-badge">{notifications}</span>}
				</button>
			</div>

			<div className="admin-content" style={{ padding: '20px' }}>
				{activeTab === 'dashboard' && (
					<div>
						<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
							<div className="admin-card">
								<h3>Total Products</h3>
								<p style={{ fontSize: '28px', fontWeight: 'bold', color: '#6d4c41' }}>127</p>
							</div>
							<div className="admin-card">
								<h3>Total Orders</h3>
								<p style={{ fontSize: '28px', fontWeight: 'bold', color: '#6d4c41' }}>1,245</p>
							</div>
							<div className="admin-card">
								<h3>Total Users</h3>
								<p style={{ fontSize: '28px', fontWeight: 'bold', color: '#6d4c41' }}>847</p>
							</div>
							<div className="admin-card">
								<h3>Total Revenue</h3>
								<p style={{ fontSize: '28px', fontWeight: 'bold', color: '#6d4c41' }}>₹45,320</p>
							</div>
						</div>

						<div style={{ marginTop: '20px' }}>
							<h3>Recent Activity</h3>
							<div className="activity-log">
								<div className="activity-item">
									<span className="activity-time">Just now</span>
									<span>New order received - ORD-004</span>
								</div>
								<div className="activity-item">
									<span className="activity-time">2 mins ago</span>
									<span>Product "Classic Belt" stock updated</span>
								</div>
								<div className="activity-item">
									<span className="activity-time">15 mins ago</span>
									<span>New user registered</span>
								</div>
								<div className="activity-item">
									<span className="activity-time">1 hour ago</span>
									<span>Order ORD-003 marked as delivered</span>
								</div>
							</div>
						</div>
					</div>
				)}

				{activeTab === 'products' && <ProductManagement />}
				{activeTab === 'orders' && <OrderManagement />}
      </div>
    </div>
  )
}

