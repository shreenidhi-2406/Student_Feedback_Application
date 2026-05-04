const FeedbackList = ({ feedbacks }) => {
  return (
    <div className="card list-card" style={{ animationDelay: '0.2s' }}>
      <h2>Recent Feedback</h2>
      
      {feedbacks.length === 0 ? (
        <div className="no-feedback">
          <p>No feedback submitted yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="feedback-list">
          {feedbacks.map((feedback, index) => (
            <div 
              key={feedback.id} 
              className="feedback-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feedback-header">
                <span className="student-name">{feedback.name}</span>
              </div>
              <div className="student-contact">
                <span>✉️ {feedback.email}</span>
                <span>📞 {feedback.contactNo}</span>
              </div>
              <div className="feedback-msg">
                {feedback.message}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;
