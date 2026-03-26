import React, { useState } from 'react'
import api from '../api/axios'

export default function Contact() {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
		type: 'contact'
	})
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [submitMessage, setSubmitMessage] = useState('')

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		})
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		setIsSubmitting(true)

		try {
			const response = await api.post('/contact', formData)
			if (response.data.success) {
				setSubmitMessage('✅ Message sent successfully!')
				setFormData({ name: '', email: '', message: '', type: 'contact' })
			}
		} catch (error) {
			setSubmitMessage('❌ Something went wrong. Try again.')
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<div style={styles.page}>

			<h1 style={styles.title}>📬 Get in Touch</h1>

			<div style={styles.container}>

				{/* LEFT SIDE - INFO */}
				<div style={styles.infoCard}>
					<h2>LeatherCraft</h2>
					<p>Handcrafted elegance, delivered to you.</p>

					<div style={styles.infoItem}>📍 Pollachi, Tamil Nadu</div>
					<div style={styles.infoItem}>📞 +91 98765 43210</div>
					<div style={styles.infoItem}>📧 info@leathercraft.com</div>

					<div style={styles.quote}>
						"Crafted with passion, worn with pride."
					</div>
				</div>

				{/* RIGHT SIDE - FORM */}
				<div style={styles.formCard}>
					<h2>Send Message</h2>

					{submitMessage && (
						<div style={styles.messageBox}>
							{submitMessage}
						</div>
					)}

					<form onSubmit={handleSubmit}>
						<input
							type="text"
							name="name"
							placeholder="Your Name"
							value={formData.name}
							onChange={handleChange}
							required
							style={styles.input}
						/>

						<input
							type="email"
							name="email"
							placeholder="Your Email"
							value={formData.email}
							onChange={handleChange}
							required
							style={styles.input}
						/>

						<textarea
							name="message"
							placeholder="Your Message..."
							value={formData.message}
							onChange={handleChange}
							required
							rows="4"
							style={styles.textarea}
						/>

						<p style={styles.counter}>
							{formData.message.length}/200 characters
						</p>

						<button type="submit" disabled={isSubmitting} style={styles.button}>
							{isSubmitting ? 'Sending...' : '🚀 Send Message'}
						</button>
					</form>
				</div>

			</div>

			{/* FAQ with modern cards */}
			<div style={styles.faqSection}>
				<h2>❓ Quick Help</h2>
				<div style={styles.faqGrid}>
					<div style={styles.faqCard}>
						<h3>Returns</h3>
						<p>30-day easy return policy.</p>
					</div>
					<div style={styles.faqCard}>
						<h3>Shipping</h3>
						<p>5-7 days delivery across India.</p>
					</div>
					<div style={styles.faqCard}>
						<h3>Quality</h3>
						<p>100% genuine premium leather.</p>
					</div>
				</div>
			</div>

		</div>
	)
}

const styles = {
	page: {
		padding: "30px",
		fontFamily: "Arial",
		background: "linear-gradient(to right, #fdfcfb, #e2d1c3)"
	},
	title: {
		textAlign: "center",
		fontSize: "36px",
		marginBottom: "30px"
	},
	container: {
		display: "flex",
		gap: "30px",
		flexWrap: "wrap",
		justifyContent: "center"
	},
	infoCard: {
		flex: 1,
		minWidth: "300px",
		padding: "30px",
		background: "rgba(255,255,255,0.6)",
		backdropFilter: "blur(10px)",
		borderRadius: "15px",
		boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
	},
	infoItem: {
		marginTop: "10px",
		fontSize: "16px"
	},
	quote: {
		marginTop: "20px",
		fontStyle: "italic",
		color: "#6d4c41"
	},
	formCard: {
		flex: 1,
		minWidth: "300px",
		padding: "30px",
		background: "white",
		borderRadius: "15px",
		boxShadow: "0 8px 20px rgba(0,0,0,0.1)"
	},
	input: {
		width: "100%",
		padding: "10px",
		margin: "10px 0",
		borderRadius: "8px",
		border: "1px solid #ccc"
	},
	textarea: {
		width: "100%",
		padding: "10px",
		marginTop: "10px",
		borderRadius: "8px",
		border: "1px solid #ccc"
	},
	counter: {
		fontSize: "12px",
		color: "gray"
	},
	button: {
		width: "100%",
		padding: "12px",
		marginTop: "15px",
		background: "#6d4c41",
		color: "white",
		border: "none",
		borderRadius: "8px",
		cursor: "pointer",
		transition: "0.3s"
	},
	messageBox: {
		padding: "10px",
		marginBottom: "10px",
		background: "#e8f5e9",
		borderRadius: "5px"
	},
	faqSection: {
		marginTop: "50px",
		textAlign: "center"
	},
	faqGrid: {
		display: "flex",
		gap: "20px",
		justifyContent: "center",
		flexWrap: "wrap",
		marginTop: "20px"
	},
	faqCard: {
		padding: "20px",
		background: "white",
		borderRadius: "10px",
		boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
		minWidth: "200px"
	}
}