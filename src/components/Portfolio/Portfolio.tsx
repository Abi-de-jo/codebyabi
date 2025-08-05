import React, { useState } from 'react';
import './Portfolio.css';

const projects = [
  {
    id: 1,
    title: 'Luxury Watch Brand',
    category: 'web',
    image: 'https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29tcGFueXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=600&',
    description: 'Complete digital transformation for a Swiss watchmaker'
  },
  {
    id: 2,
    title: 'High-End Real Estate',
    category: 'branding',
    image: 'https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29tcGFueXxlbnwwfHwwfHx8MA%3D%3D',
    description: 'Brand strategy for exclusive property developers'
  },
  {
    id: 3,
    title: 'Premium Cosmetics',
    category: 'web',
    image: 'https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29tcGFueXxlbnwwfHwwfHx8MA%3D%3D',
    description: 'E-commerce experience for organic skincare'
  },
  {
    id: 4,
    title: 'Fine Dining Group',
    category: 'marketing',
    image: 'https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29tcGFueXxlbnwwfHwwfHx8MA%3D%3D',
    description: 'Digital marketing for Michelin-starred restaurants'
  },
  {
    id: 5,
    title: 'Private Aviation',
    category: 'branding',
    image: 'https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29tcGFueXxlbnwwfHwwfHx8MA%3D%3D',
    description: 'Rebranding for elite air travel service'
  },
  {
    id: 6,
    title: 'Art Gallery',
    category: 'web',
    image: 'https://plus.unsplash.com/premium_photo-1680281937048-735543c5c0f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y29tcGFueXxlbnwwfHwwfHx8MA%3D%3D',
    description: 'Virtual exhibition platform for contemporary art'
  }
];

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="section portfolio-section">
      <div className="container">
        <div className="section-title">
          <h2>Our Signature Work</h2>
          <p>Case studies of premium brand transformations</p>
        </div>
        
        <div className="portfolio-filters">
          <button 
            className={activeFilter === 'all' ? 'active' : ''}
            onClick={() => setActiveFilter('all')}
          >
            All
          </button>
          <button 
            className={activeFilter === 'web' ? 'active' : ''}
            onClick={() => setActiveFilter('web')}
          >
            Web Design
          </button>
          <button 
            className={activeFilter === 'branding' ? 'active' : ''}
            onClick={() => setActiveFilter('branding')}
          >
            Branding
          </button>
          <button 
            className={activeFilter === 'marketing' ? 'active' : ''}
            onClick={() => setActiveFilter('marketing')}
          >
            Marketing
          </button>
        </div>
        
        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="portfolio-item fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="portfolio-image">
                <img src={`${project.image}`} alt={project.title} />
                <div className="portfolio-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href="#" className="btn btn-outline">View Case Study</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;