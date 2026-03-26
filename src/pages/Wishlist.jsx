import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

export default function Wishlist(){
	const navigate = useNavigate()
	const { wishlist, removeFromWishlist, addToCart } = useContext(CartContext)

	if (wishlist.length === 0) {
		return (
			<div>
				<h1 className="page-title">Wishlist</h1>
				<div style={{ padding: '0 20px' }}>
					<p>No items in your wishlist yet.</p>
					<button className="btn primary" onClick={() => navigate('/')}>Browse Products</button>
				</div>
			</div>
		)
	}

	return (
		<div>
			<h1 className="page-title">My Wishlist</h1>

			<div className="product-grid">
				{wishlist.map(item => (
					<div className="product-card" key={item.id}>
						<div className="card-image">{item.image || '👜'}</div>
						<h3>{item.name}</h3>
						<p className="card-price">₹{item.price}</p>
						<div className="card-actions">
							<button className="btn-small" onClick={() => addToCart(item)}>Add to Cart</button>
							<button
								className="btn-small wishlist"
								onClick={() => removeFromWishlist(item.id)}
								title="Remove from Wishlist"
								style={{ background: '#c7756e' }}
							>
								❌
							</button>
						</div>
						<button className="btn-full" onClick={() => navigate(`/product/${item.id}`)}>View Details</button>
					</div>
				))}
			</div>
		</div>
	)
}