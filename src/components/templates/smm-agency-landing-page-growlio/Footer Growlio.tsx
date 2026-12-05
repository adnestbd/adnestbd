
import media0 from "@/assets/a1.svg";
import media1 from "@/assets/a2.svg";
import media2 from "@/assets/a3.svg";
import media3 from "@/assets/a4.svg";
import media4 from "@/assets/a5.svg";
import media5 from "@/assets/a6.svg";
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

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
        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Calculate eye pupil translation
  const calculatePupilOffset = (eyeCenterX: number, eyeCenterY: number) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    
    // We need the absolute position of the eyes on the screen
    const rect = containerRef.current.getBoundingClientRect();
    const absEyeX = rect.left + (eyeCenterX * scale);
    const absEyeY = rect.top + (eyeCenterY * scale);
    
    // dx and dy are relative to the scaled screen, so we must unscale them to apply to the unscaled pupil transform
    const dx = (mousePos.x - absEyeX) / scale;
    const dy = (mousePos.y - absEyeY) / scale;
    
    const angle = Math.atan2(dy, dx);
    
    // Calculate the maximum allowed travel for the pupil center so it perfectly touches the edge
    const Rx = (263.87 - 98.62) / 2;
    const Ry = (438 - 98.62) / 2;
    
    const maxDist = (Rx * Ry) / Math.sqrt(Math.pow(Ry * Math.cos(angle), 2) + Math.pow(Rx * Math.sin(angle), 2));
    
    const distToMouse = Math.sqrt(dx * dx + dy * dy);
    
    // Limit distance to maxDist
    const dist = Math.min(distToMouse * 0.3, maxDist);
    
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist
    };
  };

  // Eye centers relative to the 1440 container
  // Eyes are in Frame 460 (left: 425, top: 801, width: 590, height: 438)
  // Left eye center: 425 + 132 = 557, Y = 801 + 219 = 1020
  // Right eye center: 425 + 326 + 132 = 883, Y = 801 + 219 = 1020
  const leftPupilOffset = calculatePupilOffset(557, 1020);
  const rightPupilOffset = calculatePupilOffset(883, 1020);

const socialIcons = [
  { url: media0, left: '87px', top: '197px' },
  { url: media1, left: '369px', top: '104px' },
  { url: media2, left: '219px', top: '456px' },
  { url: media3, left: '14px', top: '614px' },
  { url: media4, left: '1056px', top: '259px' },
  { url: media5, left: '1325px', top: '129px' },
];

  return (
    <>
      
      
      {isMobile ? (
        <div style={{ width: '100%', backgroundColor: 'var(--growlio-ink-18)', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden', position: 'relative', paddingTop: '60px' }}>
          
          <motion.h2 
            style={{ fontSize: '60px', lineHeight: '64px', textAlign: 'center', color: 'var(--growlio-surface-1)', margin: '0 20px 40px', fontFamily: 'var(--font-display)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Don’t Hesitate to Reach Out
          </motion.h2>
          
          <motion.div 
            className="get-started-btn animated-btn"
            style={{ marginBottom: '60px', zIndex: 2 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            onClick={scrollToContact}
          >
            <div className="btn-text-container">
              <p className="btn-text">Get Started</p>
            </div>
            <div className="btn-arrow-container">
              <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795" stroke="var(--growlio-green-1)" strokeWidth="3.08333" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3.08 3.08"/>
              </svg>
            </div>
          </motion.div>

          <div style={{ width: '100%', backgroundColor: 'var(--growlio-green-1)', padding: '60px 20px', display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center', borderRadius: '40px 40px 0 0', boxSizing: 'border-box' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', width: '100%', maxWidth: '400px' }}>
              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>Navigation</h4>
                <div className="col-links">
{[
  { name: 'Work', id: 'case-studies' },
  { name: 'Services', id: 'our-services' },
  { name: 'About Us', id: 'about-us' },
  { name: 'Process', id: 'our-process' },
].map((item, idx) => (
  <div
    key={idx}
    className="link-item"
    onClick={() => {
      document.getElementById(item.id)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }}
    style={{ cursor: 'pointer' }}
  >
    <div className="link-dot"></div>
    <p className="link-text" style={{ fontSize: '14px' }}>
      {item.name}
    </p>
  </div>
))}
                </div>
              </div>

              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>Services</h4>
<div className="col-links">
  {['Social Media Marketing', 'Website Development', 'Content Creation', 'AI Automation'].map((item, idx) => (
    <div
      key={idx}
      className="link-item"
      onClick={() =>
        document.getElementById('our-services')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
      style={{ cursor: 'pointer' }}
    >
      <div className="link-dot"></div>
      <p className="link-text" style={{ fontSize: '14px' }}>{item}</p>
    </div>
  ))}
</div>
              </div>
              
              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>Connect</h4>
                <div className="col-links">
                  {['Instagram', 'Behance', 'LinkedIn', 'Dribbble'].map((item, idx) => (
                    <div key={idx} className="link-item">
                      <div className="link-dot"></div><p className="link-text" style={{ fontSize: '14px' }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>ADNEST BD</h4>
                <div className="company-info" style={{ width: '100%' }}>
                  <p className="company-text" style={{ fontSize: '14px', lineHeight: '20px' }}>Websites, web apps & custom software built for ambitious businesses.</p>
                  <p className="company-text" style={{ fontSize: '14px', marginTop: '10px' }}>Comilla 3500, Bangladesh</p>
                </div>
              </div>
            </div>

            <div className="logo-container" style={{ position: 'relative', left: 'auto', top: 'auto', marginTop: '20px' }}>
              <svg width="40" height="37" viewBox="0 0 66 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M33 0L64.1769 30.5L33 61L1.82309 30.5L33 0Z" fill="var(--growlio-surface-24)"/>
                <path d="M33 13.725L49.5 30.5L33 47.275L16.5 30.5L33 13.725Z" fill="var(--growlio-green-1)"/>
              </svg>
             <h2 className="logo-text" style={{ fontSize: '36px', fontFamily: 'var(--font-display)' }}>ADNEST</h2>
            </div>
            
            <p className="copyright" style={{ position: 'relative', left: 'auto', top: 'auto', transform: 'none', textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>© 2024 AdNest BD. All Rights Reserved.</p>
          </div>
        </div>
      ) : (
        <div className="footer-section-wrapper" style={{ height: 1793 * scale }}>
          <div className="footer-container" ref={containerRef} style={{ transform: `scale(${scale})` }}>
        <motion.div 
          className="footer-ellipse"
          initial={{ y: 800, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        ></motion.div>

        {socialIcons.map((icon, idx) => (
          <div 
            key={idx} 
            className="floating-icon"
            style={{
              left: icon.left,
              top: icon.top
            }}
          >
            <img 
              src={icon.url} 
              alt={`Social icon ${idx + 1}`} 
            />
          </div>
        ))}

        <div className="footer-header">
          <motion.h2 
            className="footer-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05, delayChildren: 0.6 } },
              hidden: {}
            }}
          >
            {"Don’t Hesitate to Reach Out".split(" ").map((word, i, arr) => (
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
          
          <motion.div 
            className="get-started-btn animated-btn"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 1 }}
            onClick={scrollToContact}
          >
            <div className="btn-text-container">
              <p className="btn-text">Get Started</p>
            </div>
            <div className="btn-arrow-container">
              <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795" stroke="var(--growlio-green-1)" strokeWidth="3.08333" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3.08 3.08"/>
              </svg>
            </div>
          </motion.div>
        </div>

        <div className="eyes-container">
          <div className="eye">
            <div 
              className="pupil" 
              style={{ transform: `translate(${leftPupilOffset.x}px, ${leftPupilOffset.y}px)` }}
            ></div>
          </div>
          <div className="eye">
            <div 
              className="pupil"
              style={{ transform: `translate(${rightPupilOffset.x}px, ${rightPupilOffset.y}px)` }}
            ></div>
          </div>
        </div>

        <motion.div 
          className="footer-links-row"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          variants={{
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
            hidden: {}
          }}
        >
          {/* Navigation Column */}
          <motion.div 
            className="footer-col" 
            style={{ left: '0px' }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            <h4 className="col-title">Navigation</h4>
            <div className="col-links">
{[
  { name: 'Work', id: 'case-studies' },
  { name: 'Services', id: 'our-services' },
  { name: 'About Us', id: 'about-us' },
  { name: 'Process', id: 'our-process' }
].map((item, idx) => (
  <div
    key={idx}
    className="link-item"
    onClick={() => document.getElementById(item.id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })}
    style={{ cursor: 'pointer' }}
  >
    <div className="link-dot"></div>
    <p className="link-text" style={{ fontSize: '14px' }}>{item.name}</p>
  </div>
))}
            </div>
          </motion.div>

          {/* Company Info Column */}
          <motion.div 
            className="footer-col" 
            style={{ left: '160px' }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            <h4 className="col-title">ADNEST BD</h4>
            <div className="company-info">
              <p className="company-text">AdNest helps businesses grow through social media marketing, professional website development, and AI-powered business automation.</p>
              <p className="company-text" style={{ marginTop: '10px' }}>Comilla 3500, Bangladesh</p>
            </div>
          </motion.div>

          {/* Connect Column */}
          <motion.div 
            className="footer-col" 
            style={{ left: '1040px' }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            <h4 className="col-title">Connect</h4>
            <div className="col-links">
              {['Instagram', 'Behance', 'LinkedIn', 'Dribbble'].map((item, idx) => (
                <div key={idx} className="link-item">
                  <div className="link-dot"></div>
                  <p className="link-text">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Services Column */}
          <motion.div 
            className="footer-col" 
            style={{ left: '1240px' }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
          >
            <h4 className="col-title">Services</h4>
<div className="col-links">
  {['Social Media Marketing', 'Website Development', 'Content Creation', 'AI Automation'].map((item, idx) => (
    <div
      key={idx}
      className="link-item"
      onClick={() =>
        document.getElementById('our-services')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
      style={{ cursor: 'pointer' }}
    >
      <div className="link-dot"></div>
      <p className="link-text">{item}</p>
    </div>
  ))}
</div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="logo-container"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <svg width="66" height="61" viewBox="0 0 66 61" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M33 0L64.1769 30.5L33 61L1.82309 30.5L33 0Z" fill="var(--growlio-surface-24)"/>
            <path d="M33 13.725L49.5 30.5L33 47.275L16.5 30.5L33 13.725Z" fill="var(--growlio-green-1)"/>
          </svg>
          <h2 className="logo-text" style={{ fontFamily: 'var(--font-display)' }}>ADNEST</h2>
        </motion.div>

        <motion.p 
          className="copyright"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          © 2024 AdNest BD. All Rights Reserved.
        </motion.p>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
