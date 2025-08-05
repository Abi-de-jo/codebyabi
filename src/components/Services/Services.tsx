import React from 'react';
import './Services.css';

const services = [
  {
    title: 'Brand Strategy',
    description: 'Comprehensive brand positioning and messaging to establish market dominance.',
    icon: '🎯'
  },
  {
    title: 'Premium Web Design',
    description: 'Bespoke, high-performance websites that reflect your brand excellence.',
    icon: '💎'
  },
  {
    title: 'Luxury Digital Marketing',
    description: 'Exclusive campaigns targeting high-net-worth individuals and premium audiences.',
    icon: '📈'
  },
  {
    title: 'UI/UX Excellence',
    description: 'Impeccable user experiences that delight and convert your elite clientele.',
    icon: '✨'
  },
  {
    title: 'Content Creation',
    description: 'Sophisticated content that speaks to your discerning audience.',
    icon: '🖋️'
  },
  {
    title: 'Digital Transformation',
    description: 'Future-proof your business with cutting-edge digital solutions.',
    icon: '🚀'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-title">
          <h2>Our Premium Services</h2>
          <p>Tailored solutions for brands that demand excellence</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">Learn more →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;