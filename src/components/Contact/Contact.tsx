import React, { useState } from 'react';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info fade-in">
            <h2>Ready to Elevate Your Brand?</h2>
            <p>
              Contact us to discuss how we can transform your digital presence into a premium experience.
            </p>
            
            <div className="contact-details">
              <div className="detail">
                <h4>Email</h4>
                <a href="mailto:hello@elevateagency.com">hello@elevateagency.com</a>
              </div>
              <div className="detail">
                <h4>Phone</h4>
                <a href="tel:+11234567890">+1 (123) 456-7890</a>
              </div>
              <div className="detail">
                <h4>Office</h4>
                <p>123 Premium Avenue<br />New York, NY 10001</p>
              </div>
            </div>
          </div>
          
          <div className="contact-form fade-in" style={{ animationDelay: '0.2s' }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="company"
                  placeholder="Company (Optional)"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;