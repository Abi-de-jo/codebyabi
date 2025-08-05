import React from 'react';
import './Team.css';

const teamMembers = [
  {
    id: 1,
    name: 'Alexander Pierce',
    role: 'Founder & Creative Director',
    bio: 'Visionary leader with 15+ years in luxury branding',
    image: 'alexander.jpg'
  },
  {
    id: 2,
    name: 'Gabrielle Chen',
    role: 'Senior Art Director',
    bio: 'Aesthetic perfectionist with an eye for premium design',
    image: 'gabrielle.jpg'
  },
  {
    id: 3,
    name: 'Dominic Wright',
    role: 'Strategy Director',
    bio: 'Brand strategist for Fortune 500 luxury brands',
    image: 'dominic.jpg'
  },
  {
    id: 4,
    name: 'Serena Moreau',
    role: 'Digital Marketing Lead',
    bio: 'Expert in targeting high-net-worth audiences',
    image: 'serena.jpg'
  }
];

const Team: React.FC = () => {
  return (
    <section id="team" className="section team-section">
      <div className="container">
        <div className="section-title">
          <h2>Meet Our Team</h2>
          <p>The creative minds behind premium brand transformations</p>
        </div>
        
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div 
              key={member.id} 
              className="team-member fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="member-image">
                <img src={`/assets/images/team/${member.image}`} alt={member.name} />
                <div className="member-overlay">
                  <p>{member.bio}</p>
                  <div className="member-social">
                    <a href="#">LinkedIn</a>
                    <a href="#">Dribbble</a>
                  </div>
                </div>
              </div>
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;