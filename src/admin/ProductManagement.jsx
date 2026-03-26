import React, { useState } from 'react'
import { SHOP_PRODUCTS } from '../data/shopProducts'

/** Admin demo list: first 5 shop products only (same catalog as storefront). */
const ADMIN_SEED = SHOP_PRODUCTS.slice(0, 5).map((p, i) => ({
	id: p.id,
	name: p.name,
	price: p.price,
	category: p.category,
	stock: 20 - i * 2,
}))

export default function ProductManagement() {
	const [products, setProducts] = useState(ADMIN_SEED)

	const [showForm, setShowForm] = useState(false)
	const [editingId, setEditingId] = useState(null)
	const [formData, setFormData] = useState({ name: '', price: '', category: '', stock: '' })

	const handleAdd = () => {
		setEditingId(null)
		setFormData({ name: '', price: '', category: '', stock: '' })
		setShowForm(true)
	}

	const handleEdit = (product) => {
		setEditingId(product.id)
		setFormData(product)
		setShowForm(true)
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (editingId) {
			setProducts(products.map(p => p.id === editingId ? { ...formData, id: editingId } : p))
		} else {
			setProducts([...products, { ...formData, id: Date.now() }])
		}
		setShowForm(false)
	}

	const handleDelete = (id) => {
		if (window.confirm('Are you sure?')) {
			setProducts(products.filter(p => p.id !== id))
		}
	}

	return (
		<div>
			<div style={{ marginBottom: '20px' }}>
				<button className="btn primary" onClick={handleAdd}>+ Add Product</button>
			</div>

			{showForm && (
				<div className="order-form-overlay" onClick={() => setShowForm(false)}>
					<div className="order-form-modal" onClick={e => e.stopPropagation()}>
						<div className="form-header">
							<h2>{editingId ? 'Edit Product' : 'Add Product'}</h2>
							<button className="close-btn" onClick={() => setShowForm(false)}>✕</button>
						</div>
						<form onSubmit={handleSubmit}>
							<div className="form-group">
								<label>Product Name *</label>
								<input
									type="text"
									value={formData.name}
									onChange={e => setFormData({ ...formData, name: e.target.value })}
									className="form-input"
									required
								/>
							</div>
							<div className="form-group">
								<label>Price *</label>
								<input
									type="number"
									value={formData.price}
									onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
									className="form-input"
									required
									step="0.01"
								/>
							</div>
							<div className="form-group">
								<label>Category *</label>
								<input
									type="text"
									value={formData.category}
									onChange={e => setFormData({ ...formData, category: e.target.value })}
									className="form-input"
									required
								/>
							</div>
							<div className="form-group">
								<label>Stock *</label>
								<input
									type="number"
									value={formData.stock}
									onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) })}
									className="form-input"
									required
								/>
							</div>
							<div className="form-actions">
								<button type="button" className="btn" onClick={() => setShowForm(false)}>Cancel</button>
								<button type="submit" className="btn primary">Save</button>
							</div>
						</form>
					</div>
				</div>
			)}

			<div style={{ overflowX: 'auto' }}>
				<table className="cart-table">
					<thead>
						<tr>
							<th>Product Name</th>
							<th>Price</th>
							<th>Category</th>
							<th>Stock</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{products.map(p => (
							<tr key={p.id}>
								<td>{p.name}</td>
								<td>${p.price}</td>
								<td>{p.category}</td>
								<td>
									<span style={{ background: p.stock > 10 ? '#d4edda' : '#f8d7da', padding: '4px 8px', borderRadius: '4px' }}>
										{p.stock}
									</span>
								</td>
								<td>
									<button className="btn-small" onClick={() => handleEdit(p)}>Edit</button>
									<button className="btn-small" onClick={() => handleDelete(p.id)} style={{ background: '#c7756e', color: 'white', marginLeft: '4px' }}>Delete</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
