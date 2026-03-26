import React, { useState, useEffect } from 'react'
import { useSocket } from '../context/SocketContext'

export default function OrderManagement() {
	const { socket } = useSocket()
	const [orders, setOrders] = useState(() => {
		const saved = JSON.parse(localStorage.getItem('orders') || '[]')
		if (saved.length > 0) return saved
		return [
			{ id: 'ORD-001', customer: 'John Doe', total: 189.99, status: 'Pending', date: '2024-01-04', items: 3, productName: 'Bundle' },
			{ id: 'ORD-002', customer: 'Jane Smith', total: 450.00, status: 'Shipped', date: '2024-01-03', items: 5, productName: 'Bundle' },
			{ id: 'ORD-003', customer: 'Mike Johnson', total: 89.99, status: 'Delivered', date: '2024-01-02', items: 1, productName: 'Leather Wallet' },
			{ id: 'ORD-004', customer: 'Sarah Williams', total: 245.50, status: 'Processing', date: '2024-01-04', items: 2, productName: 'Bundle' },
		]
	})

	useEffect(() => {
		localStorage.setItem('orders', JSON.stringify(orders))
	}, [orders])

	useEffect(() => {
		if (socket) {
			socket.on('newOrder', (newOrder) => {
				setOrders(prev => [...prev, newOrder])
			})
			socket.on('orderStatusUpdate', (data) => {
				setOrders(prev => prev.map(o => o.id === data.orderId ? { ...o, status: data.status } : o))
			})
		}
	}, [socket])

	const [selectedOrder, setSelectedOrder] = useState(null)
	const [newStatus, setNewStatus] = useState('')

	const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

	const handleStatusUpdate = (orderId, status) => {
		setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o))
		if (socket) {
			socket.emit('updateOrderStatus', { orderId, status })
		}
		setSelectedOrder(null)
	}

	const statusColor = {
		'Pending': '#ffc107',
		'Processing': '#17a2b8',
		'Shipped': '#007bff',
		'Delivered': '#28a745',
		'Cancelled': '#dc3545'
	}

	return (
		<div>
			<div style={{ marginBottom: '20px' }}>
				<h3>Total Orders: {orders.length}</h3>
			</div>

			<div style={{ overflowX: 'auto' }}>
				<table className="cart-table">
					<thead>
						<tr>
							<th>Order ID</th>
							<th>Customer</th>
							<th>Product</th>
							<th>Items</th>
							<th>Total</th>
							<th>Status</th>
							<th>Date</th>
							<th>Action</th>
						</tr>
					</thead>
					<tbody>
						{orders.map(order => (
							<tr key={order.id}>
								<td><strong>{order.id}</strong></td>
								<td>{order.customer}</td>
								<td>{order.productName || 'Bundle'}</td>
								<td>{order.items}</td>
								<td>${order.total.toFixed(2)}</td>
								<td>
									<span
										style={{
											background: statusColor[order.status],
											color: 'white',
											padding: '4px 12px',
											borderRadius: '4px',
											fontSize: '12px',
											fontWeight: 'bold'
										}}
									>
										{order.status}
									</span>
								</td>
								<td>{order.date}</td>
								<td>
									<button
										className="btn-small"
										onClick={() => setSelectedOrder(order.id)}
									>
										Update
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{selectedOrder && (
				<div className="order-form-overlay" onClick={() => setSelectedOrder(null)}>
					<div className="order-form-modal" onClick={e => e.stopPropagation()}>
						<div className="form-header">
							<h2>Update Order Status</h2>
							<button className="close-btn" onClick={() => setSelectedOrder(null)}>✕</button>
						</div>
						<div style={{ padding: '20px' }}>
							<p><strong>Order ID:</strong> {selectedOrder}</p>
							<p><strong>Current Status:</strong> {orders.find(o => o.id === selectedOrder)?.status}</p>

							<div className="form-group">
								<label>New Status</label>
								<select
									value={newStatus}
									onChange={e => setNewStatus(e.target.value)}
									className="form-input"
								>
									<option value="">Select Status</option>
									{statuses.map(s => (
										<option key={s} value={s}>{s}</option>
									))}
								</select>
							</div>

							<div className="form-actions">
								<button className="btn" onClick={() => setSelectedOrder(null)}>Cancel</button>
								<button
									className="btn primary"
									onClick={() => {
										if (newStatus) {
											handleStatusUpdate(selectedOrder, newStatus)
											setNewStatus('')
										}
									}}
								>
									Update Status
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
