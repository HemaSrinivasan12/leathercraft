import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const ProductFeedback = ({ productId, productName }) => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchFeedbacks();
  }, [productId]);

  const fetchFeedbacks = async () => {
    try {
      const response = await api.get(`/feedback/product/${productId}`);
      setFeedbacks(response.data.data || []);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      await api.post('/feedback', {
        productId,
        rating,
        comment,
        productName
      });

      setSuccess('Feedback submitted successfully!');
      setComment('');
      setRating(5);
      setShowFeedbackForm(false);
      fetchFeedbacks(); // Refresh feedbacks
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setSubmitting(false);
    }
  };

  const renderStars = (interactive = false, currentRating = rating) => {
    return (
      <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            style={{
              fontSize: '20px',
              color: star <= currentRating ? '#ffd700' : '#ddd',
              cursor: interactive ? 'pointer' : 'default',
              transition: 'color 0.2s'
            }}
            onClick={interactive ? () => setRating(star) : undefined}
          >
            {star <= currentRating ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  const calculateAverageRating = () => {
    if (feedbacks.length === 0) return 0;
    const sum = feedbacks.reduce((acc, f) => acc + f.rating, 0);
    return (sum / feedbacks.length).toFixed(1);
  };

  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Loading feedbacks...</div>;
  }

  return (
    <div style={{ marginTop: '30px', padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ margin: 0, color: '#6d4c41' }}>Product Feedback</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: '#666' }}>Average Rating:</span>
          <span style={{ fontWeight: 'bold', color: '#ffd700' }}>
            {renderStars(false, calculateAverageRating())} ({calculateAverageRating()})
          </span>
          <span style={{ color: '#999', fontSize: '14px' }}>({feedbacks.length} reviews)</span>
        </div>
      </div>

      {showFeedbackForm ? (
        <form onSubmit={handleSubmitFeedback} style={{ marginBottom: '20px', padding: '15px', background: 'white', borderRadius: '6px' }}>
          <h4 style={{ marginTop: 0, color: '#6d4c41' }}>Leave Your Feedback</h4>
          
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Rating *</label>
            {renderStars(true)}
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Comment</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with this product..."
              rows="3"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                resize: 'vertical',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {error && (
            <div style={{ color: '#f44336', marginBottom: '10px', padding: '10px', background: '#ffebee', borderRadius: '4px' }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{ color: '#4caf50', marginBottom: '10px', padding: '10px', background: '#e8f5e8', borderRadius: '4px' }}>
              {success}
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setShowFeedbackForm(false)}
              style={{
                background: '#ddd',
                color: '#666',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              style={{
                background: submitting ? '#ccc' : '#4caf50',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '4px',
                cursor: submitting ? 'not-allowed' : 'pointer'
              }}
            >
              {submitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setShowFeedbackForm(true)}
          style={{
            background: '#6d4c41',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            marginBottom: '20px'
          }}
        >
          Write a Review
        </button>
      )}

      {feedbacks.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>No reviews yet. Be the first to review this product!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {feedbacks.map((feedback) => (
            <div key={feedback._id} style={{ padding: '15px', background: 'white', borderRadius: '6px', border: '1px solid #e0e0e0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div>
                  <strong>{feedback.userName || 'Anonymous'}</strong>
                  <span style={{ marginLeft: '10px', color: '#999', fontSize: '14px' }}>
                    {new Date(feedback.createdAt).toLocaleDateString()}
                  </span>
                </div>
                {renderStars(false, feedback.rating)}
              </div>
              <p style={{ margin: '10px 0', color: '#666', lineHeight: '1.5' }}>
                {feedback.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductFeedback;
