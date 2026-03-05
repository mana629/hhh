import React, { useState, useEffect } from 'react';
import '../styles/Services.css';
import { getServices } from '../services/api';

const Services = () => {
  const [services, setServices] = useState([
    {
      id: 1,
      title: 'Health Insurance',
      icon: '🏥',
      description: 'Complete medical coverage with access to top healthcare providers and affordable premiums.'
    },
    {
      id: 2,
      title: 'Auto Insurance',
      icon: '🚗',
      description: 'Protect yourself and your vehicle with comprehensive auto coverage and fast claims processing.'
    },
    {
      id: 3,
      title: 'Home Insurance',
      icon: '🏠',
      description: 'Safeguard your home and belongings with our flexible homeowners insurance policies.'
    },
    {
      id: 4,
      title: 'Life Insurance',
      icon: '👨‍👩‍👧‍👦',
      description: 'Secure your family\'s financial future with customizable life insurance plans.'
    },
    {
      id: 5,
      title: 'Business Insurance',
      icon: '💼',
      description: 'Comprehensive coverage solutions designed specifically for small and large businesses.'
    },
    {
      id: 6,
      title: 'Travel Insurance',
      icon: '✈️',
      description: 'Travel with peace of mind with our comprehensive travel protection plans.'
    }
  ]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch services from backend (uncomment when backend is ready)
    // const fetchServices = async () => {
    //   setLoading(true);
    //   try {
    //     const data = await getServices();
    //     setServices(data);
    //   } catch (error) {
    //     console.error('Error fetching services:', error);
    //   }
    //   setLoading(false);
    // };
    // fetchServices();
  }, []);

  return (
    <section className="services" id="services">
      <div className="services-content">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">Comprehensive coverage for every aspect of your life</p>
        {loading ? (
          <p>Loading services...</p>
        ) : (
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button className="learn-more">Learn More →</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
