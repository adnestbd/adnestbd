import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const svgUrls = [
  '/assets/1.svg',
  '/assets/2.svg',
  '/assets/3.svg',
  '/assets/4.svg',
  '/assets/5.svg',
  '/assets/6.svg',
  '/assets/7.svg',
  '/assets/8.svg',
  '/assets/9.svg'
];

const socialIcons = [
  { rotate: '12.56deg', left: '-285px', top: '551px' },
  { rotate: '12.56deg', left: '-202px', top: '575px' },
  { rotate: '12.56deg', left: '-119px', top: '599px' },
  { rotate: '12.56deg', left: '-36px', top: '623px' },
  { rotate: '3.6deg', left: '47px', top: '647px' },
  { rotate: '1.56deg', left: '134px', top: '662px' },
  { rotate: '0deg', left: '220px', top: '665px' },
  { rotate: '0.09deg', left: '307px', top: '662px' },
  { rotate: '-9.48deg', left: '387px', top: '644px' },
  { rotate: '-14.55deg', left: '470px', top: '619px' },
  { rotate: '-21.55deg', left: '548px', top: '589px' },
  { rotate: '-26.7deg', left: '626px', top: '548px' },
  { rotate: '-35.98deg', left: '694px', top: '502px' },
  { rotate: '-37.93deg', left: '764px', top: '449px' },
  { rotate: '-37.93deg', left: '832px', top: '397px' },
  { rotate: '-37.93deg', left: '900px', top: '345px' },
  { rotate: '-36.97deg', left: '966px', top: '296px' },
  { rotate: '-36.43deg', left: '1035px', top: '249px' },
  { rotate: '-10.98deg', left: '1125px', top: '220px' },
  { rotate: '2.44deg', left: '1234px', top: '225px' },
  { rotate: '5.94deg', left: '1313px', top: '228px' },
  { rotate: '12deg', left: '1396px', top: '236px' },
  { rotate: '15.54deg', left: '1474px', top: '259px' },
  { rotate: '15.2deg', left: '1550px', top: '284px' },
  { rotate: '15.2deg', left: '1626px', top: '309px' },
  { rotate: '15.2deg', left: '1702px', top: '334px' },
  { rotate: '15.2deg', left: '1778px', top: '359px' }
].map((icon, idx) => ({ ...icon, url: svgUrls[idx % 9] }));

const Header = () => {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);

      if (mobile) {
        setScale(1); // Do not scale down on mobile, use responsive flex layout
      } else {
        const availableWidth = window.innerWidth - 160; 
        let newScale = availableWidth / 1440;
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 805; 
        newScale = Math.min(newScale, heightScale);
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div style={isMobile ? { ...styles['fullWidthWrapper'], height: 'auto', minHeight: '100vh', padding: '20px', boxSizing: 'border-box', position: 'relative' } : styles['fullWidthWrapper']}>


      <div style={isMobile ? {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      } : { ...styles['container'], transform: `scale(${scale})` }}>

        {/* Navigation Bar */}
        <div style={isMobile ? {
          display: 'flex',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          padding: '20px',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxSizing: 'border-box',
          zIndex: 50,
          backgroundColor: isMenuOpen ? 'var(--growlio-surface-1)' : 'var(--growlio-ink-4)'
        } : styles['navBar']}>
          <div style={styles['logoGroup']}>
            <svg width="22" height="20" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 0L21.3923 10L11 20L0.607696 10L11 0Z" fill="var(--growlio-green-1)"/>
              <path d="M11 4.5L16.5 10L11 15.5L5.5 10L11 4.5Z" fill="var(--growlio-surface-1)"/>
            </svg>
            <span style={styles['logoText']}>AdNest</span>
          </div>

          {!isMobile && (
            <div style={styles['menuGroup']}>





{!isMobile && (
  <div style={styles['menuGroup']}>
    {[
      { name: 'Home', href: '#header' },
      { name: 'Services', href: '#our-services' },
      { name: 'About Us', href: '#about-us' },
      { name: 'Case Studies', href: '#case-studies' }
    ].map((item) => (
      <motion.a
        key={item.name}
        href={item.href}
        onMouseEnter={() => setActiveNav(item.name)}
        onClick={() => setActiveNav(item.name)}
        style={{
          position: 'relative',
          isolation: 'isolate',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '12px 18px',
          borderRadius: '999px',
          textDecoration: 'none',
          color: activeNav === item.name
            ? '#FFFFFF'
            : 'var(--growlio-green-1)',
          fontFamily: 'var(--font-sans)',
          fontSize: '14px',
          fontWeight: 500,
          whiteSpace: 'nowrap',
          zIndex: 1
        }}
      >
        {activeNav === item.name && (
          <>
            {/* Orange flame glow */}
            <motion.div
              layoutId="navFlame"
              animate={{
                scaleX: [1, 1.15, 0.96, 1.12, 1],
                scaleY: [1, 0.85, 1.12, 0.92, 1],
                rotate: [0, -2, 2, -1, 0]
              }}
              transition={{
                scaleX: {
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut'
                },
                scaleY: {
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                },
                rotate: {
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                },
                layout: {
                  type: 'spring',
                  stiffness: 350,
                  damping: 28
                }
              }}
              style={{
                position: 'absolute',
                inset: '-12px',
                borderRadius: '999px',
                background: `
                  radial-gradient(
                    ellipse at 15% 50%,
                    rgba(32, 168, 137, 0.95),
                    transparent 55%
                  ),
                  radial-gradient(
                    ellipse at 85% 50%,
                    rgba(32, 168, 137, 0.85),
                    transparent 55%
                  ),
                  radial-gradient(
                    ellipse at 50% 0%,
                    rgba(32, 168, 137, 0.75),
                    transparent 65%
                  ),
                  radial-gradient(
                    ellipse at 50% 100%,
                    rgba(32, 168, 137, 0.75),
                    transparent 65%
                  )
                `,
                filter: 'blur(8px)',
                pointerEvents: 'none',
                zIndex: -2
              }}
            />

            {/* Teal active pill */}
            <motion.div
              layoutId="activeNavPill"
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 30
              }}
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '999px',
                background: '#024F47',
boxShadow: `
  0 0 12px rgba(32, 168, 137, 0.65),
  0 0 25px rgba(32, 168, 137, 0.45),
  0 0 40px rgba(32, 168, 137, 0.25)
`,
                zIndex: -1
              }}
            />
          </>
        )}

        <span style={{ position: 'relative', zIndex: 2 }}>
          {item.name}
        </span>
      </motion.a>
    ))}


{/* More Dropdown */}
<div
  style={{ position: 'relative' }}
  onMouseEnter={() => setIsMoreOpen(true)}
  onMouseLeave={() => setIsMoreOpen(false)}
>
  <motion.button
    onClick={() => {
      setIsMoreOpen(!isMoreOpen);
      setActiveNav('More');
    }}
    style={{
      position: 'relative',
      isolation: 'isolate',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      padding: '12px 18px',
      border: 'none',
      borderRadius: '999px',
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      fontWeight: 500,
      color: activeNav === 'More' ? '#FFFFFF' : 'var(--growlio-green-1)',
      whiteSpace: 'nowrap',
      zIndex: 1
    }}
  >
    {activeNav === 'More' && (
      <>
        <motion.div
          layoutId="navFlame"
          animate={{
            scaleX: [1, 1.15, 0.96, 1.12, 1],
            scaleY: [1, 0.85, 1.12, 0.92, 1],
            rotate: [0, -2, 2, -1, 0]
          }}
          transition={{
            scaleX: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
            scaleY: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
            layout: { type: 'spring', stiffness: 350, damping: 28 }
          }}
          style={{
            position: 'absolute',
            inset: '-12px',
            borderRadius: '999px',
            background: `
              radial-gradient(ellipse at 15% 50%, rgba(32, 168, 137, 0.95), transparent 55%),
              radial-gradient(ellipse at 85% 50%, rgba(32, 168, 137, 0.85), transparent 55%),
              radial-gradient(ellipse at 50% 0%, rgba(32, 168, 137, 0.75), transparent 65%),
              radial-gradient(ellipse at 50% 100%, rgba(32, 168, 137, 0.75), transparent 65%)
            `,
            filter: 'blur(8px)',
            pointerEvents: 'none',
            zIndex: -2
          }}
        />

        <motion.div
          layoutId="activeNavPill"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '999px',
            background: '#024F47',
            boxShadow: `
              0 0 12px rgba(32, 168, 137, 0.65),
              0 0 25px rgba(32, 168, 137, 0.45),
              0 0 40px rgba(32, 168, 137, 0.25)
            `,
            zIndex: -1
          }}
        />
      </>
    )}

    <span style={{ position: 'relative', zIndex: 2 }}>More</span>
    <span style={{ position: 'relative', zIndex: 2, fontSize: '12px' }}>⌄</span>
  </motion.button>

  {isMoreOpen && (
    <div
      style={{
        position: 'absolute',
        top: '100%',
        left: '-20px',
        width: '190px',
        padding: '12px',
        backgroundColor: '#FFFFFF',
        border: '1px solid rgba(36, 75, 60, 0.12)',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        zIndex: 100
      }}
    >
      {[
        { name: 'Our Process', href: '#our-process' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'FAQ', href: '#faq' },
        { name: 'Pricing', href: '#pricing' }
      ].map((item) => (
        <motion.a
          key={item.name}
          href={item.href}
          onMouseEnter={() => setActiveNav(item.name)}
          onClick={() => {
            setActiveNav(item.name);
            setIsMoreOpen(false);
          }}
          style={{
            position: 'relative',
            isolation: 'isolate',
            display: 'flex',
            alignItems: 'center',
            padding: '10px 12px',
            borderRadius: '999px',
            textDecoration: 'none',
            fontFamily: 'var(--font-sans)',
            fontSize: '15px',
            fontWeight: 500,
            color: activeNav === item.name ? '#FFFFFF' : 'var(--growlio-green-1)',
            zIndex: 1
          }}
        >
          {activeNav === item.name && (
            <>
              <motion.div
                layoutId="navFlame"
                animate={{
                  scaleX: [1, 1.15, 0.96, 1.12, 1],
                  scaleY: [1, 0.85, 1.12, 0.92, 1],
                  rotate: [0, -2, 2, -1, 0]
                }}
                transition={{
                  scaleX: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
                  scaleY: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
                  layout: { type: 'spring', stiffness: 350, damping: 28 }
                }}
                style={{
                  position: 'absolute',
                  inset: '-5px',
                  borderRadius: '999px',
                  background: `
                    radial-gradient(ellipse at 15% 50%, rgba(32, 168, 137, 0.95), transparent 55%),
                    radial-gradient(ellipse at 85% 50%, rgba(32, 168, 137, 0.85), transparent 55%),
                    radial-gradient(ellipse at 50% 0%, rgba(32, 168, 137, 0.75), transparent 65%),
                    radial-gradient(ellipse at 50% 100%, rgba(32, 168, 137, 0.75), transparent 65%)
                  `,
                  filter: 'blur(8px)',
                  pointerEvents: 'none',
                  zIndex: -2
                }}
              />

              <motion.div
                layoutId="activeNavPill"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '999px',
                  background: '#024F47',
                  boxShadow: `
                    0 0 12px rgba(32, 168, 137, 0.65),
                    0 0 25px rgba(32, 168, 137, 0.45),
                    0 0 40px rgba(32, 168, 137, 0.25)
                  `,
                  zIndex: -1
                }}
              />
            </>
          )}

          <span style={{ position: 'relative', zIndex: 2 }}>
            {item.name}
          </span>
        </motion.a>
      ))}
    </div>
  )}
</div>

  </div>
)}




            </div>
          )}

          {isMobile ? (
            <div style={{ cursor: 'pointer', padding: '8px' }} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-green-1)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            </div>
          ) : (
<motion.div
  style={styles['startProject']}
  className="nav-item"
  onClick={scrollToContact}
  whileHover={{
    backgroundColor: '#20A889',
    scale: 1.04
  }}
  whileTap={{ scale: 0.97 }}
>
  <span style={styles['startProjectText']}>Start a Project</span>
</motion.div>
          )}

          {/* Mobile Dropdown Menu */}
          {isMobile && isMenuOpen && (
            <div style={{
              position: 'absolute',
              top: '72px',
              left: 0,
              width: '100%',
              backgroundColor: 'var(--growlio-surface-1)',
              display: 'flex',
              flexDirection: 'column',
              padding: '20px',
              gap: '24px',
              boxSizing: 'border-box',
              borderBottom: '1px solid var(--growlio-green-2)',
              boxShadow: '0 10px 15px -3px var(--growlio-ink-1)'
            }}>


{[
  { name: 'Home', section: 'header' },
  { name: 'Services', section: 'our-services' },
  { name: 'About Us', section: 'about-us' },
  { name: 'Case Studies', section: 'case-studies' },
  { name: 'Our Process', section: 'our-process' },
  { name: 'Pricing', section: 'pricing' },
  { name: 'Testimonials', section: 'testimonials' },
  { name: 'FAQ', section: 'faq' }
].map((item, idx) => (
  <a
    key={idx}
    href={`#${item.section}`}
    onClick={() => setIsMenuOpen(false)}
    style={{ ...styles['menuItem'], textDecoration: 'none' }}
    className="nav-item"
  >
    <div style={styles['menuDot']}></div>
    <span style={styles['menuText']}>{item.name}</span>
  </a>
))}


              <div
                style={{ ...styles['startProject'], alignSelf: 'flex-start', marginTop: '10px' }}
                onClick={() => {
                  setIsMenuOpen(false);
                  scrollToContact();
                }}
              >
                <span style={styles['startProjectText']}>Start a Project</span>
              </div>
            </div>
          )}
        </div>

        {/* Hero Content */}
        <div style={isMobile ? {
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '20px',
          width: '100%',
          paddingTop: '112px', // 72px nav + 40px gap
          zIndex: 20
        } : styles['heroContent']}>
          <motion.h1 
            style={isMobile ? {
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: '44px',
              lineHeight: '1.1',
              color: 'var(--growlio-green-1)'
            } : styles['heroTitle']}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
              hidden: {}
            }}
          >
            {"Turn social media into real business growth".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'top' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '-100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.h1>
          <motion.p 
            style={isMobile ? {
              fontFamily: 'var(--font-sans)',
              fontWeight: 500,
              fontSize: '16px',
              lineHeight: '1.5',
              color: 'var(--growlio-green-1)',
              opacity: 0.8
            } : styles['heroSubtitle']}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.02, delayChildren: 0.3 } },
              hidden: {}
            }}
          >
            {"AdNest is a digital marketing agency in Bangladesh helping businesses grow through strategic marketing, professional website development, and AI-powered business automation.".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'top' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '-100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.p>
          <div
            className="animated-btn"
            onClick={scrollToContact}
            style={isMobile ? { ...styles['ctaWrapper'], marginTop: 0 } : styles['ctaWrapper']}
          >
            <div style={styles['ctaIconCircle']}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 5L13 12L6 19" stroke="var(--growlio-surface-3)" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                <path d="M13 5L20 12L13 19" stroke="var(--growlio-surface-3)" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
              </svg>
            </div>
            <div style={styles['ctaTextPill']}>
              <span style={styles['ctaText']}>Get a Free Strategy</span>
            </div>
          </div>
        </div>

        {/* Social Media Curved Icons - Hidden on Mobile */}
        {!isMobile && (
          <motion.div style={styles['iconsContainer']}
            initial={{ y: 200, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {socialIcons.map((icon, idx) => {
              const N = socialIcons.length;
              const startIdx = idx + 1; 

              const getSequence = (arr: any[], sIdx: number) => {
                const seq = [];
                for (let i = 0; i <= arr.length; i++) {
                  seq.push(arr[(sIdx + i) % arr.length]);
                }
                return seq;
              };

              const xSeq = getSequence(socialIcons.map(s => parseInt(s.left)), startIdx);
              const ySeq = getSequence(socialIcons.map(s => parseInt(s.top)), startIdx);
              const rotateSeq = getSequence(socialIcons.map(s => s.rotate), startIdx);

              const segments = socialIcons.map((p1, i) => {
                if (i === N - 1) return 0.0001;
                const p2 = socialIcons[i + 1];
                if (!p2) return 0;
                const dx = parseInt(p2.left) - parseInt(p1.left);
                const dy = parseInt(p2.top) - parseInt(p1.top);
                return Math.sqrt(dx * dx + dy * dy);
              });

              const totalDistance = segments.reduce((sum, val) => sum + val, 0);
              const segmentTimes = segments.map(d => d / totalDistance);

              const times = [0];
              let currentTime = 0;
              for (let i = 0; i < N; i++) {
                const currentSegmentIdx = (startIdx + i) % N;
                currentTime += (segmentTimes[currentSegmentIdx] ?? 0);
                if (currentTime > 1) currentTime = 1;
                times.push(currentTime);
              }
              times[times.length - 1] = 1;

              return (
                <motion.div key={idx} style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '70.44px',
                  height: '70.44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  opacity: 1
                }}
                animate={{ x: xSeq, y: ySeq, rotate: rotateSeq, opacity: 1 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear", times: times }}
                >
                  <img 
                    src={icon.url} 
                    alt={`Social Icon ${idx}`}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
                  />
                </motion.div>
              );
            })}
          </motion.div>
        )}


        {/* Hero Image Container */}
        <motion.div style={isMobile ? {
          width: '100%',
          height: '400px',
          backgroundColor: 'var(--growlio-green-1)',
          borderRadius: '24px',
          overflow: 'hidden',
          position: 'relative'
        } : styles['heroImageContainer']}
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={isMobile ? {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '6px 12px',
            position: 'absolute',
            right: '12px',
            top: '12px',
            backgroundColor: 'var(--growlio-surface-2)',
            borderRadius: '999px',
            zIndex: 20,
            boxShadow: '0 4px 12px var(--growlio-ink-2)'
          } : styles['viewsBadge']}>
            <span style={styles['viewsText']}>32M Views</span>
          </div>
          <video 
            src="/assets/smm.mp4"
            autoPlay 
            loop 
            muted 
            playsInline 
            style={isMobile ? { ...styles['heroImage'], borderRadius: 'inherit' } : styles['heroImage']} 
          />
        </motion.div>

      </div>
    </div>
  );
};

const styles = {
  fullWidthWrapper: {
    width: '100%',
    height: '100vh',
    backgroundColor: 'var(--growlio-surface-1)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center', // This guarantees vertical centering
    overflow: 'hidden',
  },
  container: {
    width: '1440px',
    height: '805px',
    position: 'relative',
    transformOrigin: 'center center',
    flexShrink: 0, 
  },

navBar: {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  position: 'absolute',
  width: 'calc(100% - 80px)',
  maxWidth: '1240px',
  height: '76px',
  top: '24px',
  left: '50%',
  transform: 'translateX(-50%)',
  padding: '0 24px',
  boxSizing: 'border-box',
  backgroundColor: '#FBFADD',
  borderRadius: '999px',
  zIndex: 50,
  boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
},

  logoGroup: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer'
  },
  logoText: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    fontSize: '22px',
    textTransform: 'capitalize',
    color: 'var(--growlio-ink-3)',
  },



menuGroup: {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '2px',
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  padding: '6px',
  backgroundColor: '#FFFFFF',
  borderRadius: '999px',
  boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
  border: '1px solid rgba(36, 75, 60, 0.08)'
},


  menuItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'opacity 0.2s'
  },
  menuDot: {
    width: '6px',
    height: '6px',
    backgroundColor: 'var(--growlio-ink-3)',
    borderRadius: '1px',
  },
  menuText: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 500,
    fontSize: '16px',
    color: 'var(--growlio-ink-3)',
  },
startProject: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '14px 26px',
  backgroundColor: '#024F47',
  borderRadius: '999px',
  cursor: 'pointer',
  transition: 'all 0.3s ease'
},
startProjectText: {
  fontFamily: 'var(--font-sans)',
  fontWeight: 600,
  fontSize: '15px',
  color: '#FFFFFF',
  whiteSpace: 'nowrap'
},
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '32px',
    position: 'absolute',
    width: '640px',
    left: '0px', // Adjusted from 80px since container is now 1440px
    top: '160px',
    zIndex: 20
  },
  heroTitle: {
    width: '642.76px',
    height: '240px',
    fontFamily: 'var(--font-display)',
    fontStyle: 'normal',
    fontWeight: 700,
    fontSize: '94px',
    lineHeight: '80px',
    letterSpacing: 0,
    color: 'var(--growlio-green-1)',
    flex: 'none',
    order: 0,
    alignSelf: 'stretch',
    flexGrow: 0,
    margin: 0,
  },
  heroSubtitle: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 400,
    fontSize: '18px',
    lineHeight: '1.6',
    color: 'var(--growlio-green-1)',
    margin: 0,
    maxWidth: '560px'
  },
  ctaWrapper: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '6px',
    gap: '8px',
    border: '1.5px solid var(--growlio-green-1)',
    borderRadius: '100px',
    marginTop: '10px',
    cursor: 'pointer'
  },
  ctaIconCircle: {
    width: '54px',
    height: '54px',
    backgroundColor: 'var(--growlio-green-1)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctaTextPill: {
    height: '54px',
    padding: '0 32px',
    backgroundColor: 'var(--growlio-green-1)',
    borderRadius: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctaText: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: '22px',
    color: 'var(--growlio-surface-2)',
    letterSpacing: 0,
    whiteSpace: 'nowrap'
  },
  iconsContainer: {
    position: 'absolute',
    width: '1600px', // Original width
    height: '805px',
    left: '-80px', // Shifts all absolute icon coordinates correctly onto the 1440px canvas
    top: '0px',
    pointerEvents: 'none'
  },
  heroImageContainer: {
    position: 'absolute',
    width: '480px',
    height: '680px',
    right: '0px', // Adjusted from 80px to align to right edge of 1440px container
    bottom: '0px',
    backgroundColor: 'var(--growlio-green-1)',
    borderRadius: '40px 40px 0px 0px',
    zIndex: 15,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '40px 40px 0px 0px',
  },
  viewsBadge: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '8px 20px',
    position: 'absolute',
    right: '24px',
    top: '24px',
    backgroundColor: 'var(--growlio-surface-2)',
    borderRadius: '999px',
    zIndex: 20,
    boxShadow: '0 4px 12px var(--growlio-ink-2)'
  },
  viewsText: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 600,
    fontSize: '14px',
    color: 'var(--growlio-green-1)',
  }
} satisfies Record<string, React.CSSProperties>;

export default Header;