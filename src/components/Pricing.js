import React, { useState, useEffect } from 'react';
import '../styles/Pricing.css';

const Pricing = () => {
  const [plans, setPlans] = useState([
    {
      id: 1,
      name: 'Basic',
      price: 29,
      featured: false,
      duration: 'per month',
      features: [
        'Basic coverage',
        'Online management',
        '24/7 support',
        'Claims up to $50,000'
      ]
    },
    {
      id: 2,
      name: 'Professional',
      price: 59,
      featured: true,
      duration: 'per month',
      features: [
        'Full coverage',
        'Priority support',
        'Mobile app access',
        'Claims up to $500,000',
        'Annual wellness benefits'
      ]
    },
    {
      id: 3,
      name: 'Premium',
      price: 99,
      featured: false,
      duration: 'per month',
      features: [
        'Comprehensive coverage',
        'Dedicated agent',
        'Fast-track claims',
        'Unlimited claims',
        'Premium benefits package'
      ]
    }
  ]);

  const handleChoosePlan = (planName) => {
    alert(`You selected the ${planName} plan!`);
    // This would typically redirect to a checkout or enrollment page
  };

  return (
    <section className="pricing" id="pricing">
      <div className="pricing-content">
        <h2 className="section-title">Simple & Transparent Pricing</h2>
        <p className="section-subtitle">Choose the plan that fits your needs</p>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
            >
              {plan.featured && <div className="popular-badge">POPULAR</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">${plan.price}</div>
              <div className="plan-duration">{plan.duration}</div>
              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <button
                className="btn-primary"
                onClick={() => handleChoosePlan(plan.name)}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
