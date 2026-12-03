
import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const handleGetStarted = (packageName: string) => {
    window.dispatchEvent(
      new CustomEvent("adnest-package-selected", {
        detail: `Let's talk about AdNest ${packageName} Package`,
      })
    );

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="pricing-section">
      

      <div className="pricing-header">
        <div className="pricing-tag">

        </div>
        <div className="pricing-title-container">
          <motion.h2 
            className="pricing-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {"Plans for Every Stage".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.h2>
          <motion.p className="pricing-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Choose a plan that fits your brand today and scale your social media strategy as your business grows.
          </motion.p>
        </div>
      </div>

      <motion.div 
        className="pricing-cards"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={{
          visible: { transition: { staggerChildren: 0.2 } },
          hidden: {}
        }}
      >
        {/* Starter Plan */}
        <motion.div 
          className="pricing-card"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
          }}
        >
          <div className="card-left">
            <h3 className="plan-name">Starter</h3>
            <div className="plan-price-container">
              <div className="price-row">
                <p className="price-amount">$150</p>
                <p className="price-period">/ month</p>
              </div>
              <p className="plan-description">For brands building their social presence.</p>
            </div>
            <div
              className="get-started-btn animated-btn"
              onClick={() => handleGetStarted("Starter")}
            >
              <div className="btn-text-container">
                <p className="btn-text">Get Started</p>
              </div>
              <div className="btn-arrow-container">
                <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L7.5 6L1 11" stroke="var(--growlio-green-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                </svg>
              </div>
            </div>
          </div>
          <div className="card-right">
            <h4 className="included-title">What’s included</h4>
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">2 Social Platforms</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">12 Posts / Month</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">5 Target Audiences</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">3 Engagement Strategies</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">1 Content Calendar</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Professional Plan */}
        <motion.div 
          className="pricing-card"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
          }}
        >
          <div className="card-left">
            <h3 className="plan-name">Professional</h3>
            <div className="plan-price-container">
              <div className="price-row">
                <p className="price-amount">$250</p>
                <p className="price-period">/ month</p>
              </div>
              <p className="plan-description">For brands ready to grow consistently.</p>
            </div>
            <div
              className="get-started-btn animated-btn"
              onClick={() => handleGetStarted("Professional")}
            >
              <div className="btn-text-container">
                <p className="btn-text">Get Started</p>
              </div>
              <div className="btn-arrow-container">
                <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L7.5 6L1 11" stroke="var(--growlio-green-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                </svg>
              </div>
            </div>
          </div>
          <div className="card-right">
            <h4 className="included-title">What’s included</h4>
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">4 Social Platforms</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">25 Posts / Month</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">10 Target Audiences</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">6 Engagement Strategies</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">2 Content Calendars</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enterprise Plan */}
        <motion.div 
          className="pricing-card enterprise"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
          }}
        >
          <div className="card-left">
            <h3 className="plan-name">Enterprise</h3>
            <div className="plan-price-container">
              <div className="price-row">
                <p className="price-amount">$400</p>
                <p className="price-period">/ month</p>
              </div>
              <p className="plan-description">looking for a complete social growth solution.</p>
            </div>
            <div
              className="get-started-btn animated-btn"
              onClick={() => handleGetStarted("Enterprise")}
            >
              <div className="btn-text-container">
                <p className="btn-text">Get Started</p>
              </div>
              <div className="btn-arrow-container">
                <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L7.5 6L1 11" stroke="var(--growlio-green-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                </svg>
              </div>
            </div>
          </div>
          <div className="card-right">
            <h4 className="included-title">What’s included</h4>
            <div className="features-list">
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">Unlimited Social Platforms</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">50 Posts / Month</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">Unlimited Target Audiences</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">Advanced Engagement Strategies</p>
              </div>
              <div className="feature-item">
                <div className="feature-dot"></div>
                <p className="feature-text">Custom Content Calendars</p>
              </div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Pricing;
