
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FAQ = () => {
  const [scale, setScale] = useState(1);
  const [activeQuestion, setActiveQuestion] = useState(0);

  const faqs = [
    {
      question: 'What does a social media marketing agency do?',
      answer: 'AdNest helps businesses grow their online presence through social media strategy, content creation, paid advertising, community management, and performance tracking.'
    },
    {
      question: 'Which social platforms do you work with?',
      answer: 'We work across all major platforms including Instagram, TikTok, LinkedIn, Facebook, X (Twitter), and Pinterest to maximize your reach.'
    },
    {
      question: 'Can you create content for our brand?',
      answer: 'Yes, we have a dedicated creative team that produces high-quality photos, short-form videos, graphics, and written copy tailored to your brand voice.'
    },
    {
      question: 'Do you manage paid advertising?',
      answer: 'Absolutely. We design, launch, and optimize paid social campaigns to drive targeted traffic, leads, and conversions with a strong ROI.'
    },
    {
      question: 'How long does it take to see results?',
      answer: 'While early engagement spikes can happen in weeks, consistent brand growth and measurable ROI typically take 3 to 6 months of sustained strategy.'
    }
  ];

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        const availableWidth = window.innerWidth - 160; 
        let newScale = availableWidth / 1440;
        
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 766;
        
        newScale = Math.min(newScale, heightScale);

        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const activeFaq = faqs[activeQuestion] ?? faqs[0];
  if (!activeFaq) return null;

  return (
    <>
      
      
      {isMobile ? (
        <div style={{ width: '100%', backgroundColor: 'var(--growlio-surface-1)', padding: '60px 20px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
            <div className="faq-tag">
              <div className="faq-tag-dot"></div>
              <div className="faq-tag-text">FAQ</div>
            </div>
            
            <motion.h2 
              className="faq-title"
              style={{ width: '100%', fontSize: '40px', lineHeight: '46px' }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
            >
              {"Frequently Asked Questions About AdNest".split(" ").map((word, i, arr) => (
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
            <motion.p className="faq-subtitle"
              style={{ width: '100%', maxWidth: '100%' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Find answers to common questions about AdNest's social media marketing services, content creation, paid advertising, and digital marketing strategies.
            </motion.p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
            <div className="questions-card" style={{ width: '100%', height: 'auto', padding: '30px', minHeight: '300px', boxSizing: 'border-box' }}>
              <p className="questions-label" style={{ position: 'relative', left: 0, top: 0, marginBottom: '20px' }}>Questions</p>
              <div className="questions-list" style={{ position: 'relative', left: 0, top: 0, width: '100%', height: 'auto' }}>
                {faqs.map((faq, idx) => (
                  <p 
                    key={idx}
                    className={`question-item ${activeQuestion === idx ? 'active' : ''}`}
                    onClick={() => setActiveQuestion(idx)}
                    style={{ fontSize: '20px', lineHeight: '28px' }}
                  >
                    {faq.question}
                  </p>
                ))}
              </div>
            </div>

            <div className="answer-card" style={{ width: '100%', height: 'auto', padding: '30px', minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
              <div>
                <p className="answer-label" style={{ position: 'relative', left: 0, top: 0, marginBottom: '20px' }}>Answer</p>
                <div className="answer-content" style={{ position: 'relative', left: 0, top: 0, width: '100%' }}>
                  <motion.h3 
                    className="answer-title"
                    style={{ fontSize: '24px', lineHeight: '32px' }}
                    key={`title-${activeQuestion}`}
                    initial="hidden"
                    animate="visible"
                    variants={{
                      visible: { transition: { staggerChildren: 0.02 } },
                      hidden: {}
                    }}
                  >
                    {activeFaq.question.split(" ").map((word, i, arr) => (
                      <React.Fragment key={i}>
                        <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                          <motion.span
                            variants={{
                              hidden: { y: '100%', opacity: 0 },
                              visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
                            }}
                          >
                            {word}
                          </motion.span>
                        </span>
                        {i < arr.length - 1 && ' '}
                      </React.Fragment>
                    ))}
                  </motion.h3>
                  
                  <motion.p 
                    className="answer-text"
                    key={`text-${activeQuestion}`}
                    initial="hidden"
                    animate="visible"
                    variants={{
                      visible: { transition: { staggerChildren: 0.01, delayChildren: 0.2 } },
                      hidden: {}
                    }}
                  >
                    {activeFaq.answer.split(" ").map((word, i, arr) => (
                      <React.Fragment key={i}>
                        <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                          <motion.span
                            variants={{
                              hidden: { y: '100%', opacity: 0 },
                              visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
                            }}
                          >
                            {word}
                          </motion.span>
                        </span>
                        {i < arr.length - 1 && ' '}
                      </React.Fragment>
                    ))}
                  </motion.p>
                </div>
              </div>
              
              <div className="contact-cta" style={{ position: 'relative', left: 0, top: 0, padding: 0, marginTop: '40px', flexWrap: 'wrap', gap: '15px', justifyContent: 'flex-start' }}>
                <p className="contact-text">Can't find what you're looking for?</p>
                
                <div
                  className="contact-btn animated-btn"
                  onClick={scrollToContact}
                >
                  <div className="btn-text-container">
                    <p className="btn-text">Contact Us</p>
                  </div>
                  <div className="btn-arrow-container">
                    <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L7.5 6L1 11" stroke="var(--growlio-green-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="faq-section-wrapper">
          <div className="faq-container" style={{ transform: `scale(${scale})` }}>
        <div className="faq-header">
          <div className="faq-tag">

          </div>
          <div className="faq-title-container">
            <motion.h2 
              className="faq-title"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
            >
              {"Frequently Asked Questions About AdNest".split(" ").map((word, i, arr) => (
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
            <motion.p className="faq-subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Find answers to common questions about AdNest's social media marketing services, content creation, paid advertising, and digital marketing strategies.
            </motion.p>
          </div>
        </div>

        <div className="faq-content">
          <div className="questions-card">
            <p className="questions-label">Questions</p>
            <div className="questions-list">
              {faqs.map((faq, idx) => (
                <p 
                  key={idx}
                  className={`question-item ${activeQuestion === idx ? 'active' : ''}`}
                  onClick={() => setActiveQuestion(idx)}
                >
                  {faq.question}
                </p>
              ))}
            </div>
          </div>

          <div className="answer-card">
            <p className="answer-label">Answer</p>
            <div className="answer-content">
              <motion.h3 
                className="answer-title"
                key={`title-${activeQuestion}`}
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.02 } },
                  hidden: {}
                }}
              >
                {activeFaq.question.split(" ").map((word, i, arr) => (
                  <React.Fragment key={i}>
                    <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                      <motion.span
                        variants={{
                          hidden: { y: '100%', opacity: 0 },
                          visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {i < arr.length - 1 && ' '}
                  </React.Fragment>
                ))}
              </motion.h3>
              
              <motion.p 
                className="answer-text"
                key={`text-${activeQuestion}`}
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.01, delayChildren: 0.2 } },
                  hidden: {}
                }}
              >
                {activeFaq.answer.split(" ").map((word, i, arr) => (
                  <React.Fragment key={i}>
                    <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                      <motion.span
                        variants={{
                          hidden: { y: '100%', opacity: 0 },
                          visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {i < arr.length - 1 && ' '}
                  </React.Fragment>
                ))}
              </motion.p>
            </div>
            
            <div className="contact-cta">
              <p className="contact-text">Can't find what you're looking for?</p>
              
              <div
                className="contact-btn animated-btn"
                onClick={scrollToContact}
              >
                <div className="btn-text-container">
                  <p className="btn-text">Contact Us</p>
                </div>
                <div className="btn-arrow-container">
                  <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L7.5 6L1 11" stroke="var(--growlio-green-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

          </div>
        </div>
      )}
    </>
  );
};

export default FAQ;
