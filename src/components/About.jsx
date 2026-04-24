import { useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: '🚀',
      title: 'Lightning Fast Delivery',
      desc: 'Get your orders delivered within 2-3 business days. Express same-day delivery available in select cities.',
    },
    {
      icon: '🛡️',
      title: 'Secure & Protected',
      desc: 'Every transaction is encrypted with 256-bit SSL. Your data privacy is our top priority.',
    },
    {
      icon: '↩️',
      title: 'Hassle-Free Returns',
      desc: '30-day return policy with no questions asked. Full refund or exchange guaranteed.',
    },
    {
      icon: '🏆',
      title: 'Premium Quality',
      desc: 'Every product is hand-curated and quality-checked before listing to ensure the best.',
    },
  ];

  const team = [
    { name: 'Sarah Chen', role: 'CEO & Co-Founder', emoji: '👩‍💼' },
    { name: 'Marcus Rivera', role: 'Head of Products', emoji: '👨‍💻' },
    { name: 'Priya Patel', role: 'Customer Success', emoji: '👩‍🎨' },
  ];

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <span className="section-badge">💡 Our Story</span>
          <h2 className="section-title">
            Why Choose <span>Jaanexa</span>?
          </h2>
          <p className="section-subtitle">
            We're more than just a marketplace — we're your trusted shopping companion, 
            bringing you the best products with an unmatched experience.
          </p>
        </div>

        {/* Main content */}
        <div className="about-main">
          {/* Left: Brand story */}
          <div className="about-story reveal">
            <div className="about-img-container">
              <div className="about-img-bg"></div>
              <div className="about-img-card">
                <div className="about-logo-big">
                  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="60" cy="60" r="60" fill="url(#aboutGrad)"/>
                    <path d="M35 80 L60 40 L85 80" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="60" cy="65" r="12" fill="white" fillOpacity="0.25"/>
                    <circle cx="60" cy="65" r="6" fill="white" fillOpacity="0.6"/>
                    <defs>
                      <linearGradient id="aboutGrad" x1="0" y1="0" x2="120" y2="120">
                        <stop stopColor="#6366f1"/>
                        <stop offset="0.5" stopColor="#8b5cf6"/>
                        <stop offset="1" stopColor="#ec4899"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <h3 className="about-card-title">Jaanexa</h3>
                <p className="about-card-sub">Founded 2020 · Trusted by 50K+</p>
              </div>

              {/* Floating stats */}
              <div className="about-stat-float stat-float-1">
                <span className="float-value">4.9★</span>
                <span className="float-label">App Rating</span>
              </div>
              <div className="about-stat-float stat-float-2">
                <span className="float-value">120+</span>
                <span className="float-label">Countries</span>
              </div>
            </div>

            <div className="about-text-block">
              <h3 className="about-heading">
                A Passion for <span className="gradient-text">Perfect Shopping</span>
              </h3>
              <p className="about-para">
                Founded in 2020, Jaanexa was born from a simple idea: make premium products
                accessible to everyone. We curate thousands of items across fashion, tech, 
                home decor, and more — all verified for quality and value.
              </p>
              <p className="about-para">
                Our AI-powered recommendation engine learns your preferences, helping you 
                discover exactly what you love. With partnerships across 500+ brands globally,
                we bring the world's best to your doorstep.
              </p>

              <div className="about-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore Products
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{width:'16px',height:'16px'}}>
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className="about-features reveal delay-2">
            {features.map((feat, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">{feat.icon}</div>
                <div className="feature-content">
                  <h4 className="feature-title">{feat.title}</h4>
                  <p className="feature-desc">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="about-team reveal">
          <h3 className="team-title">Meet Our <span className="gradient-text">Team</span></h3>
          <div className="team-grid">
            {team.map((member, i) => (
              <div className="team-card" key={i}>
                <div className="team-avatar">
                  <span>{member.emoji}</span>
                </div>
                <div className="team-info">
                  <div className="team-name">{member.name}</div>
                  <div className="team-role">{member.role}</div>
                </div>
                <div className="team-links">
                  <button className="team-link-btn" title="LinkedIn">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                  </button>
                  <button className="team-link-btn" title="Twitter">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission Banner */}
        <div className="mission-banner reveal">
          <div className="mission-content">
            <h3>Our Mission</h3>
            <p>To democratize access to premium products and create a joyful, trustworthy shopping experience for everyone, everywhere.</p>
          </div>
          <div className="mission-values">
            {['Quality', 'Trust', 'Innovation', 'Sustainability'].map(v => (
              <div className="mission-value" key={v}>
                <span className="value-check">✓</span> {v}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
