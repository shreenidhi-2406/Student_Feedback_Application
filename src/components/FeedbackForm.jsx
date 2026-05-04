import { useState } from 'react';

const FeedbackForm = ({ onAddFeedback }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contactNo: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    onAddFeedback(formData);
    
    // Clear the form fields
    setFormData({
      name: '',
      email: '',
      contactNo: '',
      message: ''
    });
  };

  return (
    <div className="card form-card">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="John Doe"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Email ID</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            placeholder="john@example.com"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="contactNo">Contact No.</label>
          <input 
            type="tel" 
            id="contactNo" 
            name="contactNo" 
            value={formData.contactNo} 
            onChange={handleChange} 
            placeholder="+1 (555) 000-0000"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Feedback Message</label>
          <textarea 
            id="message" 
            name="message" 
            value={formData.message} 
            onChange={handleChange} 
            placeholder="Tell us what you think..."
            required
          />
        </div>
        
        <button type="submit" className="btn-submit">
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
