import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import io from 'socket.io-client';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import ProductForm from '../components/ProductForm';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalFeedbacks: 0,
    totalProducts: 0,
    pendingOrders: 0
  });
  const [socket, setSocket] = useState(null);
  const navigate = useNavigate();
  const { logout, user } = useContext(AuthContext);

  // Debug: Check if user is admin
  console.log('AdminPanel - Current user:', user);
  console.log('AdminPanel - Is admin?', user?.role === 'admin');

  // Redirect if not admin
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      console.log('Redirecting to login - not admin or no user');
      navigate('/login');
    }
  }, [user, navigate]);

  // Early return if user is not admin
  if (!user || user.role !== 'admin') {
    return (
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f5f5f5'}}>
        <div style={{textAlign: 'center'}}>
          <h2>Access Denied</h2>
          <p>You must be an admin to access this page.</p>
          <button
            onClick={() => navigate('/login')}
            style={{
              background: '#6d4c41',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  useEffect(() => {
    // Initialize Socket.IO connection
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    // Listen for new orders
    newSocket.on('newOrder', (order) => {
      setOrders(prev => [order, ...prev]);
      setStats(prev => ({
        ...prev,
        totalOrders: prev.totalOrders + 1,
        pendingOrders: prev.pendingOrders + 1
      }));
    });

    // Listen for order status updates
    newSocket.on('orderStatusUpdate', (order) => {
      setOrders(prev => prev.map(o => 
        o._id === order.orderId ? { ...o, status: order.status } : o
      ));
    });

    // Initial data fetch
    fetchInitialData();

    return () => newSocket.close();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch orders
      const ordersRes = await api.get('/admin/orders');
      setOrders(ordersRes.data.data || []);

      // Fetch feedbacks
      const feedbacksRes = await api.get('/admin/feedbacks');
      setFeedbacks(feedbacksRes.data.data || []);

      // Fetch products
      const productsRes = await api.get('/products');
      setProducts(productsRes.data || []);

      // Fetch users
      const usersRes = await api.get('/admin/users');
      setUsers(usersRes.data.data || []);

      // Calculate stats
      const ordersData = ordersRes.data.data || [];
      const productsData = productsRes.data || [];
      setStats({
        totalOrders: ordersData.length,
        totalUsers: usersRes.data.data?.length || 0,
        totalFeedbacks: feedbacksRes.data.data?.length || 0,
        totalProducts: productsData.length,
        pendingOrders: ordersData.filter(o => o.status === 'pending').length
      });
    } catch (error) {
      console.error('Error fetching initial data:', error);
      setError('Failed to load admin data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}`, { status });
      setOrders(prev => prev.map(order => 
        order._id === orderId ? { ...order, status } : order
      ));
      
      // Update stats
      if (status === 'completed') {
        setStats(prev => ({
          ...prev,
          pendingOrders: Math.max(0, prev.pendingOrders - 1)
        }));
      }
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const deleteFeedback = async (feedbackId) => {
    try {
      await api.delete(`/admin/feedback/${feedbackId}`);
      setFeedbacks(prev => prev.filter(f => f._id !== feedbackId));
      setStats(prev => ({
        ...prev,
        totalFeedbacks: prev.totalFeedbacks - 1
      }));
    } catch (error) {
      console.error('Error deleting feedback:', error);
    }
  };

  const addProduct = async (productData) => {
    try {
      const response = await api.post('/admin/products', productData);
      const newProduct = response.data.data || response.data;
      setProducts(prev => [...prev, newProduct]);
      setStats(prev => ({
        ...prev,
        totalProducts: prev.totalProducts + 1
      }));
      return newProduct;
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  };

  const updateProduct = async (productId, productData) => {
    try {
      const response = await api.put(`/admin/products/${productId}`, productData);
      const updatedProduct = response.data.data || response.data;
      setProducts(prev => prev.map(p => p._id === productId ? updatedProduct : p));
      return updatedProduct;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await api.delete(`/admin/products/${productId}`);
      setProducts(prev => prev.filter(p => p._id !== productId));
      setStats(prev => ({
        ...prev,
        totalProducts: prev.totalProducts - 1
      }));
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem('token');
    navigate('/login');
  };

  const renderDashboard = () => (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px'}}>
      <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#6d4c41', margin: '0 0 10px 0'}}>Total Orders</h3>
        <p style={{fontSize: '32px', fontWeight: 'bold', margin: '0'}}>{stats.totalOrders}</p>
      </div>
      <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#6d4c41', margin: '0 0 10px 0'}}>Total Users</h3>
        <p style={{fontSize: '32px', fontWeight: 'bold', margin: '0'}}>{stats.totalUsers}</p>
      </div>
      <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#6d4c41', margin: '0 0 10px 0'}}>Total Feedbacks</h3>
        <p style={{fontSize: '32px', fontWeight: 'bold', margin: '0'}}>{stats.totalFeedbacks}</p>
      </div>
      <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#6d4c41', margin: '0 0 10px 0'}}>Total Products</h3>
        <p style={{fontSize: '32px', fontWeight: 'bold', margin: '0'}}>{stats.totalProducts}</p>
      </div>
      <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
        <h3 style={{color: '#6d4c41', margin: '0 0 10px 0'}}>Pending Orders</h3>
        <p style={{fontSize: '32px', fontWeight: 'bold', margin: '0', color: '#f44336'}}>{stats.pendingOrders}</p>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
      <h2 style={{color: '#6d4c41', marginBottom: '20px'}}>Recent Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <div style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{background: '#f5f5f5'}}>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Order ID</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Customer</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Total</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Status</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Date</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order._id}>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>{order._id?.slice(-8)}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>{order.customerInfo?.name}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>₹{order.finalTotal || order.total}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>
                    <span style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
                      background: order.status === 'completed' ? '#4caf50' : 
                                 order.status === 'processing' ? '#ff9800' : '#f44336',
                      color: 'white'
                    }}>
                      {order.status || 'pending'}
                    </span>
                  </td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>
                    <select 
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      value={order.status || 'pending'}
                      style={{padding: '4px', borderRadius: '4px', border: '1px solid #ddd'}}
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const renderFeedbacks = () => (
    <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
      <h2 style={{color: '#6d4c41', marginBottom: '20px'}}>Customer Feedbacks</h2>
      {feedbacks.length === 0 ? (
        <p>No feedback found</p>
      ) : (
        <div style={{display: 'grid', gap: '15px'}}>
          {feedbacks.map(feedback => (
            <div key={feedback._id} style={{border: '1px solid #ddd', padding: '15px', borderRadius: '8px'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px'}}>
                <div>
                  <strong>{feedback.userName}</strong>
                  <span style={{marginLeft: '10px', color: '#666'}}>{feedback.userEmail}</span>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                  <div style={{color: '#ffd700'}}>
                    {'★'.repeat(feedback.rating)}{'☆'.repeat(5 - feedback.rating)}
                  </div>
                  <button 
                    onClick={() => deleteFeedback(feedback._id)}
                    style={{background: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer'}}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p style={{margin: '10px 0', color: '#666'}}>{feedback.comment}</p>
              <small style={{color: '#999'}}>{new Date(feedback.createdAt).toLocaleString()}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderProducts = () => (
    <div style={{background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
        <h2 style={{color: '#6d4c41', margin: 0}}>Product Management</h2>
        <button
          onClick={() => setShowProductForm(true)}
          style={{background: '#4caf50', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer'}}
        >
          Add New Product
        </button>
      </div>
      
      {showProductForm && (
        <ProductForm 
          onClose={() => {
            setShowProductForm(false);
            setEditingProduct(null);
          }}
          onSubmit={editingProduct ? updateProduct : addProduct}
          editingProduct={editingProduct}
        />
      )}
      
      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{background: '#f5f5f5'}}>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>ID</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Name</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Category</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Price</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Stock</th>
                <th style={{padding: '10px', textAlign: 'left', borderBottom: '1px solid #ddd'}}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product._id}>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>{product.id || '-'}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>{product.name}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>{product.category}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>₹{product.price}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>{product.stock || 0}</td>
                  <td style={{padding: '10px', borderBottom: '1px solid #ddd'}}>
                    <button
                      onClick={() => deleteProduct(product._id)}
                      style={{background: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px'}}
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleEditProduct(product)}
                      style={{background: '#2196f3', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer'}}
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <div style={{minHeight: '100vh', background: '#f5f5f5', padding: '20px'}}>
      <div style={{maxWidth: '1200px', margin: '0 auto'}}>
        {/* Admin Header with Logout */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px'}}>
          <h1 style={{color: '#6d4c41', margin: '0'}}>Admin Panel</h1>
          <button
            onClick={handleLogout}
            style={{
              background: '#f44336',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span>🚪</span>
            Logout
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div style={{textAlign: 'center', padding: '50px', background: 'white', borderRadius: '8px'}}>
            <div style={{fontSize: '18px', color: '#666'}}>Loading admin panel...</div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div style={{textAlign: 'center', padding: '50px', background: 'white', borderRadius: '8px'}}>
            <div style={{color: '#f44336', fontSize: '16px', marginBottom: '20px'}}>{error}</div>
            <button
              onClick={fetchInitialData}
              style={{
                background: '#6d4c41',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* Main Content */}
        {!loading && !error && (
          <>
            {/* Navigation Tabs */}
            <div style={{background: 'white', borderRadius: '8px', marginBottom: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
              <div style={{display: 'flex', borderBottom: '1px solid #ddd'}}>
                {['dashboard', 'orders', 'products', 'feedbacks'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      flex: 1,
                      padding: '15px',
                      border: 'none',
                      background: activeTab === tab ? '#6d4c41' : 'transparent',
                      color: activeTab === tab ? 'white' : '#666',
                      cursor: 'pointer',
                      fontSize: '16px',
                      fontWeight: activeTab === tab ? 'bold' : 'normal'
                    }}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'orders' && renderOrders()}
            {activeTab === 'products' && renderProducts()}
            {activeTab === 'feedbacks' && renderFeedbacks()}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
