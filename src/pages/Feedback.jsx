import React, { useState } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  const getMood = () => {
    if (rating === 5) return "😍 Loved it!";
    if (rating === 4) return "😊 Great experience!";
    if (rating === 3) return "🙂 Good";
    if (rating === 2) return "😐 Could be better";
    if (rating === 1) return "😞 Not satisfied";
    return "Rate your experience";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const feedbackData = {
        rating,
        comment: comment.trim(),
        userName: user?.name || 'Anonymous',
        userEmail: user?.email || ''
      };

      const response = await api.post('/feedback', feedbackData);
      
      if (response.data?.success) {
        setSubmitted(true);
        setRating(0);
        setComment('');
      } else {
        setError('Failed to submit feedback. Please try again.');
      }
    } catch (error) {
      console.error('Feedback submission error:', error);
      setError(error?.response?.data?.message || 'Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>💬 Share Your Experience</h1>

      {submitted ? (
        <div style={styles.successBox}>
          <h2>🎉 Thank You!</h2>
          <p>Your feedback helps us improve ❤️</p>
          <button onClick={() => {
            setSubmitted(false);
            setRating(0);
            setComment('');
          }} style={styles.button}>
            Give Another Feedback
          </button>
        </div>
      ) : (
        <div style={styles.card}>
          
          {/* Mood Text */}
          <h2 style={styles.mood}>{getMood()}</h2>

          {/* Stars */}
          <div style={styles.stars}>
            {[1,2,3,4,5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                style={{
                  ...styles.star,
                  color: star <= (hover || rating) ? "#FFD700" : "#ccc"
                }}
              >
                ★
              </span>
            ))}
          </div>

          {/* Progress Bar */}
          <div style={styles.progressContainer}>
            <div 
              style={{
                ...styles.progressBar,
                width: `${(rating/5)*100}%`
              }}
            />
          </div>

          {/* Comment */}
          <textarea
            placeholder="Tell us your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={styles.textarea}
          />

          {/* Error Message */}
          {error && (
            <div style={styles.errorBox}>
              {error}
            </div>
          )}

          {/* Character count */}
          <p style={styles.counter}>{comment.length}/200</p>

          {/* Button */}
          <button 
            onClick={handleSubmit}
            disabled={rating === 0 || isSubmitting}
            style={{
              ...styles.button,
              opacity: rating === 0 || isSubmitting ? 0.6 : 1
            }}
          >
            {isSubmitting ? 'Submitting...' : '🚀 Submit Feedback'}
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  page: {
    padding: "40px",
    textAlign: "center",
    fontFamily: "Arial",
    background: "linear-gradient(to right, #fdfcfb, #e2d1c3)"
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px"
  },
  card: {
    maxWidth: "500px",
    margin: "auto",
    padding: "30px",
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
  },
  stars: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    margin: "20px 0"
  },
  star: {
    fontSize: "40px",
    cursor: "pointer",
    transition: "0.3s"
  },
  mood: {
    fontSize: "20px",
    color: "#6d4c41"
  },
  progressContainer: {
    width: "100%",
    height: "8px",
    background: "#eee",
    borderRadius: "10px",
    margin: "15px 0"
  },
  progressBar: {
    height: "100%",
    background: "#6d4c41",
    borderRadius: "10px",
    transition: "0.3s"
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    marginTop: "10px"
  },
  counter: {
    fontSize: "12px",
    color: "gray"
  },
  button: {
    marginTop: "15px",
    padding: "12px",
    width: "100%",
    border: "none",
    borderRadius: "8px",
    background: "#6d4c41",
    color: "white",
    cursor: "pointer"
  },
  successBox: {
    padding: "40px",
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
  },
  errorBox: {
    padding: "10px",
    margin: "10px 0",
    background: "#ffebee",
    border: "1px solid #f8bbd9",
    borderRadius: "5px",
    color: "#c62828",
    fontSize: "14px"
  }
};

export default Feedback;