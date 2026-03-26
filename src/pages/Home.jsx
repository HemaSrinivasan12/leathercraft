import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home(){
	const navigate = useNavigate()

    const featuredCategories = [
        { name: 'Leather Bags', img: 'https://tse2.mm.bing.net/th/id/OIP.FDSQM5Ix6Xn9LNUIk1WzzQHaEO?pid=Api&P=0&h=180', link: '/products?cat=Bags' },
        { name: 'Shoes', img: 'https://png.pngtree.com/background/20230613/original/pngtree-many-pairs-of-shoes-in-front-of-a-wall-picture-image_3382136.jpg', link: '/products?cat=Purses' },
        { name: 'Perfumes', img: 'https://cdn.mos.cms.futurecdn.net/s47YoU2Uq4m79MsutG6HR4-2560-80.jpg', link: '/products?cat=Purses' },
    ]

	return (
		<div>
            {/* Hero Section */}
            <section className="hero" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1473188588951-e5d70d625529?auto=format&fit=crop&q=80&w=1920)'}}>
                <div className="hero-content">
                    <div className="live-badge">LIVE LEATHER MARKETPLACE</div>
                    <h1 className="hero-title">Real‑Time LeatherCraft Store</h1>
                    <p className="hero-subtitle">
                        Watch stock update live as people shop – bags, purses and accessories crafted for tech‑savvy shoppers.
                    </p>
                    <button onClick={() => navigate('/products')} className="btn btn-primary">Explore Live Products</button>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="section container">
                <div className="section-title">Curated Collections</div>
                <span className="section-subtitle">Explore our premium range</span>
                
                <div className="category-grid">
                    {featuredCategories.map((cat, idx) => (
                        <div key={idx} className="category-item" onClick={() => navigate(cat.link)}>
                            <img src={cat.img} alt={cat.name} />
                            <div className="category-overlay">
                                {cat.name}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Brand Story */}
            <section className="section" style={{background: '#EFEBE9'}}>
                <div className="container" style={{display: 'flex', alignItems: 'center', gap: '50px'}}>
                    <div style={{flex: 1}}>
                        <img src="https://static.vecteezy.com/system/resources/thumbnails/025/473/819/small_2x/leather-craft-hand-made-leather-goods-or-leather-parts-on-a-work-table-ai-generated-photo.jpg" alt="Craftsmanship" style={{width: '100%', borderRadius: '4px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'}} />
                    </div>
                    <div style={{flex: 1}}>
                        <h2 style={{fontSize: '32px', marginBottom: '20px'}}>The Art of LeatherCraft</h2>
                        <p style={{marginBottom: '20px', fontSize: '16px', color: '#5D4037'}}>
                            At LeatherCraft, we believe in the enduring beauty of genuine leather. Each piece is meticulously handcrafted by skilled artisans who have dedicated their lives to mastering the trade.
                        </p>
                        <p style={{marginBottom: '30px', fontSize: '16px', color: '#5D4037'}}>
                            From the selection of the finest hides to the final stitch, we ensure uncompromised quality and style that ages gracefully with you.
                        </p>
                        <button onClick={() => navigate('/about')} className="btn btn-outline">Our Story</button>
                    </div>
                </div>
            </section>

            {/* Newsletter / Footer Preview */}
            <section className="section container" style={{textAlign: 'center', maxWidth: '600px'}}>
                <h2 className="section-title">Join the Inner Circle</h2>
                <p style={{marginBottom: '30px'}}>Subscribe to receive updates, access to exclusive deals, and more.</p>
                <div style={{display: 'flex', gap: '10px'}}>
                    <input type="email" placeholder="Enter your email address" style={{flex: 1, padding: '15px', border: '1px solid #ddd'}} />
                    <button className="btn btn-primary">Subscribe</button>
                </div>
            </section>

            {/* Footer removed to avoid duplication with global App footer */}
		</div>
	)
}
