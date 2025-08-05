import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Sophia Laurent',
    title: 'CEO, Maison de Luxe',
    quote: 'Elevate transformed our digital presence completely. The sophistication of their work matches our brand perfectly.',
    rating: 5
  },
  {
    id: 2,
    name: 'James Vanderbilt',
    title: 'Director, Vanderbilt Estates',
    quote: 'Working with Elevate was a revelation. They understand premium branding at a fundamental level.',
    rating: 5
  },
  {
    id: 3,
    name: 'Isabella Rossi',
    title: 'Marketing Director, Bellezza Cosmetics',
    quote: 'The attention to detail and strategic thinking sets Elevate apart. Our conversion rates tripled.',
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-title">
          <h2>Client Testimonials</h2>
          <p>What our premium clients say about our work</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="testimonial-card fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <p>{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;