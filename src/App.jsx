import { useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleAddFeedback = (newFeedback) => {
    const feedbackWithMeta = {
      ...newFeedback,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString()
    };
    
    // Add to the beginning of the list to show the latest entry first
    setFeedbacks(prevFeedbacks => [feedbackWithMeta, ...prevFeedbacks]);
  };

  return (
    <div className="app-container">
      <FeedbackForm onAddFeedback={handleAddFeedback} />
      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}

export default App;
