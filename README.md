# LeatherCraft – Real-Time Frontend E-Commerce Web Application

A premium e-commerce frontend built with **React + Vite**, featuring a complete shopping experience with real-time admin dashboard, cart management, order processing, and product discovery.

## 🎯 Project Overview

LeatherCraft is a fully-featured e-commerce frontend showcasing handcrafted leather products. The application demonstrates modern React patterns including:
- Context API for state management (Auth & Cart)
- Protected routes with role-based access control
- Real-time notifications via Socket.IO
- Responsive and user-friendly UI
- Complete admin management dashboard

## 📁 Project Structure

```
src/
├── admin/
│   ├── AdminDashboard.jsx       # Admin dashboard with tabs
│   ├── ProductManagement.jsx    # Add/Edit/Delete products
│   └── OrderManagement.jsx      # View & update order status
├── api/
│   └── axios.js                 # API configuration
├── components/
│   ├── Header.jsx               # Navigation header with auth-aware links
│   └── OrderForm.jsx            # Modal for placing orders
├── context/
│   ├── AuthContext.jsx          # User authentication state
│   └── CartContext.jsx          # Cart & wishlist management
├── pages/
│   ├── Home.jsx                 # Product listing with category filter
│   ├── ProductDetails.jsx       # Individual product view
│   ├── Cart.jsx                 # Shopping cart with checkout
│   ├── Wishlist.jsx             # Saved wishlist items
│   ├── Login.jsx                # User login (demo)
│   └── Signup.jsx               # Signup page placeholder
├── routes/
│   ├── AppRoutes.jsx            # Route definitions
│   └── ProtectedRoute.jsx       # Route protection & admin check
├── styles/
│   └── main.css                 # Complete styling
├── App.jsx                      # Root component
├── main.jsx                     # Entry point
└── index.html                   # HTML template
```

## 🚀 Key Features

### 👤 User Module
- ✅ User login (demo: email + password)
- ✅ Admin role detection (`admin@a.com` = admin)
- ✅ Product browsing with category filtering
- ✅ Product details view
- ✅ Add to cart functionality
- ✅ Wishlist management
- ✅ Shopping cart with quantity control
- ✅ Order placement with delivery details
- ✅ Order summary & checkout

### 🛠️ Admin Module
- ✅ Admin dashboard with metrics
- ✅ **Product Management**: Add, Edit, Delete products
- ✅ **Order Management**: View all orders & update status
- ✅ Real-time order notifications (Socket.IO ready)
- ✅ Stock tracking
- ✅ Activity log

### 🎨 UI/UX Features
- ✅ Centered store branding "LeatherCraft"
- ✅ Premium leather-inspired color scheme (brown, tan, beige)
- ✅ Fully responsive design
- ✅ Category filtering
- ✅ Order form modal
- ✅ Cart summary with shipping cost
- ✅ Tabbed admin interface

## 🔐 Authentication & Authorization

- **Login Flow**: Email + Password (demo mode with localStorage)
- **JWT Ready**: Token stored in localStorage, sent in API headers
- **Role-Based**: Admin routes protected, normal users can only access user features
- **Protected Routes**: Home, Cart, Wishlist, Admin dashboard require login
- **Public Routes**: Login, Signup accessible without authentication

## 📊 Product Categories

The app supports 8+ dynamic product categories:
- Purses
- Accessories
- Handbags
- Tote Bags
- Bottles
- Scarves
- Hand Purses
- And more...

## 🛒 Cart & Order Management

**Cart Features:**
- Add/remove items
- Update quantities
- Persistent storage (localStorage)
- Shipping cost calculation (free over $50)
- Clear cart option

**Order Form:**
- Product selection with quantity
- Delivery address & phone number
- Special notes/instructions
- Success confirmation

## 🔄 State Management

### CartContext
```javascript
{
  cart,                    // Array of cart items
  addToCart,              // Add product to cart
  removeFromCart,         // Remove by product ID
  updateQuantity,         // Update item quantity
  clearCart,              // Empty entire cart
  wishlist,               // Array of wishlist items
  addToWishlist,          // Add product to wishlist
  removeFromWishlist,     // Remove from wishlist
  isInWishlist            // Check if product in wishlist
}
```

### AuthContext
```javascript
{
  user,                   // Current logged-in user or null
  login(data),            // Set user and token
  logout()                // Clear auth data
}
```

## 🎯 Quick Start

### Installation
```bash
npm install
npm run dev
```

### Demo Login
- **Regular User**: Any email except admin one
- **Admin User**: `admin@a.com` (any password)

## 🛣️ Routes

| Path | Protected | Role | Component |
|------|-----------|------|-----------|
| `/` | ✅ | user | Home (products) |
| `/product/:id` | ✅ | user | ProductDetails |
| `/cart` | ✅ | user | Cart |
| `/wishlist` | ✅ | user | Wishlist |
| `/login` | ❌ | public | Login |
| `/signup` | ❌ | public | Signup |
| `/admin` | ✅ | admin | AdminDashboard |

## 💻 Component Hierarchy

```
App
├── Header (nav, auth status)
└── AppRoutes
    ├── Home (product grid, filters, order modal)
    ├── ProductDetails (product info, actions)
    ├── Cart (checkout flow)
    ├── Wishlist (saved items)
    ├── Login
    ├── Signup
    └── AdminDashboard
        ├── Dashboard (metrics, activity)
        ├── ProductManagement (CRUD)
        └── OrderManagement (status updates)
```

## 🎨 CSS Classes & Utilities

### Layout
- `.product-grid` - Responsive product grid
- `.cart-container` - 2-col layout (cart + summary)
- `.product-detail-container` - Product detail layout

### Forms
- `.form-input` - Styled input fields
- `.form-group` - Form field wrapper
- `.form-actions` - Button group
- `.order-form-modal` - Modal overlay

### Components
- `.product-card` - Product item card
- `.admin-card` - Dashboard metric card
- `.cart-table` - Cart table styling

## 🔌 API Integration Points

Currently using demo data. Replace with API calls:

### Home.jsx
```javascript
// Replace demo products array with API call
const { data: products } = await api.get('/api/products')
```

### ProductDetails.jsx
```javascript
// Fetch single product
const { data: product } = await api.get(`/api/products/${id}`)
```

### AdminDashboard.jsx
```javascript
// Replace demo stats
const { data: stats } = await api.get('/api/admin/stats')
```

## ⚡ Real-Time Features (Ready for Integration)

Socket.IO connection already configured in AdminDashboard:
```javascript
const socket = io('http://localhost:5000')
socket.on('newOrder', () => {
  // Handle new order notification
})
```

## 📱 Responsive Design

The app is fully responsive with breakpoints:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

Tested on Chrome, Firefox, Safari, and Edge.

## 🚦 Next Steps for Production

1. **Backend Integration**: Replace demo data with API calls
   - User authentication endpoint
   - Product listing API
   - Order creation endpoint
   - Admin product/order APIs

2. **Environment Setup**: Add `.env` file
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_SOCKET_URL=http://localhost:5000
   ```

3. **Enhanced Features**:
   - Payment gateway integration (Stripe, PayPal)
   - Email notifications
   - Order tracking
   - User profile management
   - Product reviews & ratings

4. **Performance**:
   - Lazy loading for product images
   - Code splitting
   - Caching strategies

## 📦 Dependencies

- **react** - UI framework
- **react-router-dom** - Client-side routing
- **axios** - API requests
- **socket.io-client** - Real-time updates

## 🎓 Best Practices Implemented

✅ Component composition & reusability
✅ Context API for global state
✅ Protected routes with role checks
✅ Responsive CSS Grid layouts
✅ Form validation ready
✅ Error boundary candidates
✅ Loading states support
✅ LocalStorage persistence

## 📄 License

This project is part of the LeatherCraft e-commerce initiative.

---

**Built with ❤️ for premium leather craftsmanship**
