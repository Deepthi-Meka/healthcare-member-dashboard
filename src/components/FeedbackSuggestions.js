import React, { useState } from 'react';
import { MessageSquare, Send, Star, ThumbsUp, ThumbsDown, Lightbulb } from 'lucide-react';
import './FeedbackSuggestions.css';

const FeedbackSuggestions = () => {
  const [feedbackType, setFeedbackType] = useState('general');
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const feedbackTypes = [
    { id: 'general', label: 'General Feedback', icon: MessageSquare },
    { id: 'website', label: 'Website Experience', icon: ThumbsUp },
    { id: 'service', label: 'Customer Service', icon: Star },
    { id: 'suggestion', label: 'Feature Suggestion', icon: Lightbulb }
  ];

  const recentFeedback = [
    {
      id: 1,
      type: 'Website Experience',
      message: 'The appointment scheduling feature is very user-friendly.',
      rating: 5,
      date: 'Oct 18, 2025',
      status: 'Reviewed'
    },
    {
      id: 2,
      type: 'Feature Suggestion',
      message: 'It would be great to have mobile notifications for appointments.',
      date: 'Oct 12, 2025',
      status: 'Under Review'
    },
    {
      id: 3,
      type: 'Customer Service',
      message: 'Support team was very helpful with my insurance questions.',
      rating: 4,
      date: 'Oct 5, 2025',
      status: 'Reviewed'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the feedback to your API
    console.log({
      type: feedbackType,
      rating,
      feedback,
      suggestion
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFeedback('');
      setSuggestion('');
      setRating(0);
    }, 3000);
  };

  const renderStarRating = () => {
    return (
      <div className="star-rating">
        <label>Rate your experience:</label>
        <div className="stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={24}
              className={`star ${star <= rating ? 'filled' : ''}`}
              onClick={() => setRating(star)}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="feedback-suggestions">
      <div className="feedback-header">
        <div className="header-content">
          <MessageSquare size={32} className="header-icon" />
          <div>
            <h1>Feedback & Suggestions</h1>
            <p>Help us improve your experience by sharing your thoughts</p>
          </div>
        </div>
      </div>

      <div className="feedback-content">
        {/* Feedback Form */}
        <div className="feedback-form-section">
          <h2>Share Your Feedback</h2>
          
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">
                <ThumbsUp size={48} />
              </div>
              <h3>Thank you for your feedback!</h3>
              <p>We appreciate your input and will review it soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="feedback-form">
              {/* Feedback Type Selection */}
              <div className="form-group">
                <label>What would you like to share?</label>
                <div className="feedback-types">
                  {feedbackTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        className={`feedback-type ${feedbackType === type.id ? 'active' : ''}`}
                        onClick={() => setFeedbackType(type.id)}
                      >
                        <Icon size={20} />
                        <span>{type.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Rating (for service and website feedback) */}
              {(feedbackType === 'service' || feedbackType === 'website') && (
                <div className="form-group">
                  {renderStarRating()}
                </div>
              )}

              {/* Feedback Text */}
              <div className="form-group">
                <label htmlFor="feedback">
                  {feedbackType === 'suggestion' ? 'Your Suggestion' : 'Your Feedback'}
                </label>
                <textarea
                  id="feedback"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder={
                    feedbackType === 'suggestion'
                      ? 'Describe your feature suggestion...'
                      : 'Tell us about your experience...'
                  }
                  rows={4}
                  required
                />
              </div>

              {/* Additional Suggestion Field */}
              {feedbackType !== 'suggestion' && (
                <div className="form-group">
                  <label htmlFor="suggestion">Any Suggestions for Improvement? (Optional)</label>
                  <textarea
                    id="suggestion"
                    value={suggestion}
                    onChange={(e) => setSuggestion(e.target.value)}
                    placeholder="How can we make this better?"
                    rows={3}
                  />
                </div>
              )}

              <button type="submit" className="submit-btn">
                <Send size={16} />
                Submit Feedback
              </button>
            </form>
          )}
        </div>

        {/* Recent Feedback */}
        <div className="recent-feedback-section">
          <h2>Your Recent Feedback</h2>
          
          {recentFeedback.length > 0 ? (
            <div className="feedback-list">
              {recentFeedback.map((item) => (
                <div key={item.id} className="feedback-item">
                  <div className="feedback-item-header">
                    <div className="feedback-meta">
                      <span className="feedback-type-badge">{item.type}</span>
                      <span className="feedback-date">{item.date}</span>
                    </div>
                    <span className={`status ${item.status.toLowerCase().replace(' ', '-')}`}>
                      {item.status}
                    </span>
                  </div>
                  
                  <div className="feedback-message">
                    <p>{item.message}</p>
                  </div>
                  
                  {item.rating && (
                    <div className="feedback-rating">
                      <div className="stars-display">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            className={`star ${star <= item.rating ? 'filled' : ''}`}
                          />
                        ))}
                      </div>
                      <span>{item.rating}/5</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="no-feedback">
              <MessageSquare size={48} className="no-feedback-icon" />
              <p>You haven't submitted any feedback yet.</p>
              <p>Your input helps us improve our services!</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Feedback Options */}
      <div className="quick-feedback">
        <h2>Quick Feedback</h2>
        <p>How was your experience today?</p>
        <div className="quick-options">
          <button className="quick-option positive">
            <ThumbsUp size={20} />
            <span>Great!</span>
          </button>
          <button className="quick-option neutral">
            <MessageSquare size={20} />
            <span>Okay</span>
          </button>
          <button className="quick-option negative">
            <ThumbsDown size={20} />
            <span>Could be better</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FeedbackSuggestions;