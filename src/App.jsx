import React, { useContext } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider, AuthContext } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { SocketProvider } from './context/SocketContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Notification from './components/Notification'
import Chat from './components/Chat'
import AdminPanel from './pages/AdminPanel'

function AppContent() {
  const { user } = useContext(AuthContext)

  // If user is admin, show only admin panel
  if (user && user.role === 'admin') {
    return <AdminPanel />
  }

  return (
    <>
      {user && <Header />}
      <AppRoutes />
      {user && <Footer />}
      {user && <Notification />}
      {user && <Chat />}
    </>
  )
}

export default function App(){
	return (
		<BrowserRouter>
			<AuthProvider>
				<CartProvider>
					<SocketProvider>
						<AppContent />
					</SocketProvider>
				</CartProvider>
			</AuthProvider>
		</BrowserRouter>
	)
}
