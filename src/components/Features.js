import React from 'react';
import '../styles/Features.css';

const Features = () => {
  const features = [
    {
      id: 1,
      icon: '⚡',
      title: 'Fast Claims Processing',
      description: 'Get your claims processed in 24-48 hours with our streamlined system.'
    },
    {
      id: 2,
      icon: '📱',
      title: 'Mobile App',
      description: 'Manage your policies and claims on-the-go with our user-friendly app.'
    },
    {
      id: 3,
      icon: '💰',
      title: 'Affordable Rates',
      description: 'Competitive pricing with discounts for bundling and loyalty rewards.'
    },
    {
      id: 4,
      icon: '🎯',
      title: '24/7 Support',
      description: 'Our dedicated support team is available round-the-clock to assist you.'
    },
    {
      id: 5,
      icon: '🔒',
      title: 'Secure & Trusted',
      description: 'Trusted by millions with advanced security protecting your data.'
    },
    {
      id: 6,
      icon: '🏆',
      title: 'Award Winner',
      description: 'Recognized industry leader in customer satisfaction and service excellence.'
    }
  ];

  return (
    <section className="features" id="features">
      <div className="features-content">
        <h2 className="section-title">Why Choose SecureGuard</h2>
        <p className="section-subtitle">Industry-leading benefits and exceptional service</p>
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <div>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
