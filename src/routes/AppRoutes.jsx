import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '../pages/Home'
import Products from '../pages/Products'
import Login from '../pages/Login'
import Signup from '../pages/Signup'
import Cart from '../pages/Cart'
import Wishlist from '../pages/Wishlist'
import ProductDetails from '../pages/ProductDetails'
import Contact from '../pages/Contact'
import Feedback from '../pages/Feedback'
import About from '../pages/About'
import Profile from '../pages/Profile'
import AdminDashboard from '../admin/AdminDashboard'
import ProtectedRoute from './ProtectedRoute'

export default function AppRoutes(){
	return (
		<Routes>
			<Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
			<Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
			<Route path="/product/:id" element={<ProtectedRoute><ProductDetails /></ProtectedRoute>} />
			<Route path="/login" element={<Login />} />
			<Route path="/signup" element={<Signup />} />
			<Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
			<Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
			<Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
			<Route path="/feedback" element={<ProtectedRoute><Feedback /></ProtectedRoute>} />
			<Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
			<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
			<Route path="/admin" element={
				<ProtectedRoute admin={true}>
					<AdminDashboard />
				</ProtectedRoute>
			} />
		</Routes>
	)
}
