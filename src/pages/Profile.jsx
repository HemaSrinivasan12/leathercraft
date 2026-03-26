import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // In a real app, this would update the backend
      // const response = await api.put('/user/profile', formData);
      
      // For demo, just update local state
      setUser({
        ...user,
        ...formData
      });
      
      localStorage.setItem('user', JSON.stringify({
        ...user,
        ...formData
      }));
      
      setMessage('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error updating profile. Please try again.');
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || ''
    });
    setIsEditing(false);
  };

  return (
    <div className="profile-container">
      <h1 className="page-title">My Profile</h1>
      
      {message && (
        <div style={{
          padding: '10px',
          marginBottom: '20px',
          background: message.includes('success') ? '#d4edda' : '#f8d7da',
          color: message.includes('success') ? '#155724' : '#721c24',
          borderRadius: '5px',
          border: `1px solid ${message.includes('success') ? '#c3e6cb' : '#f5c6cb'}`
        }}>
          {message}
        </div>
      )}

      <div className="profile-content">
        <div className="profile-info">
          <h2>Personal Information</h2>
          
          {isEditing ? (
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-input"
                  rows="3"
                />
              </div>
              
              <div className="form-actions">
                <button type="submit" className="btn-primary">Save Changes</button>
                <button type="button" onClick={handleCancel} className="btn-secondary">Cancel</button>
              </div>
            </form>
          ) : (
            <div className="profile-display">
              <div className="info-item">
                <strong>Name:</strong> {user?.name}
              </div>
              <div className="info-item">
                <strong>Email:</strong> {user?.email}
              </div>
              <div className="info-item">
                <strong>Phone:</strong> {user?.phone || 'Not provided'}
              </div>
              <div className="info-item">
                <strong>Address:</strong> {user?.address || 'Not provided'}
              </div>
              <div className="info-item">
                <strong>Member Since:</strong> {new Date().toLocaleDateString()}
              </div>
              
              <button 
                onClick={() => setIsEditing(true)} 
                className="btn-primary"
                style={{ marginTop: '20px' }}
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>

        <div className="profile-stats">
          <h2>Account Summary</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Orders</h3>
              <p>0</p>
            </div>
            <div className="stat-card">
              <h3>Wishlist Items</h3>
              <p>0</p>
            </div>
            <div className="stat-card">
              <h3>Reviews</h3>
              <p>0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;