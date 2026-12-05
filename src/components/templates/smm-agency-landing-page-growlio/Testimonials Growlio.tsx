
import media0 from "@/assets/a1.png.asset.json";
import media1 from "@/assets/a2.png.asset.json";
import media2 from "@/assets/a1.png.asset.json";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);


const avatars = [
  { id: '61', bg: '/assets/11.png', text: '"We wanted more people to know about Urban Thread. AdNest helped us plan a brand awareness campaign targeting the right audience. Really liked the work."', fontSize: '24px' },
  { id: '62', bg: '/assets/12.png', text: '"Our social media page for Bloom Beauty was not getting much attention. The new content and social media strategy made the page feel much more active."', fontSize: '26px' },
  { id: '63', bg: '/assets/13.png', text: '"We needed a proper website for Northstar Traders. AdNest understood our business and created a design that feels right for our brand."', fontSize: '20px' },
  { id: '64', bg: '/assets/14.png', text: '"For Distro House, we wanted to reach more local customers. AdNest helped us plan a targeted local audience campaign. That was exactly what we needed."', fontSize: '16px' },
  { id: '65', bg: '/assets/15.png', text: '"The videos created for Crave Kitchen gave our social pages a fresh look. The ideas were creative, and the team was easy to work with."', fontSize: '16px' },
  { id: '66', bg: '/assets/16.png', text: '"We asked AdNest to improve social media marketing for FitZone. They came up with a clear content plan and understood the audience we wanted to reach."', fontSize: '16px' },
  { id: '67', bg: '/assets/17.png', text: '"Our old website for Nova Interiors felt outdated. The new website design looks cleaner and makes it easier for visitors to explore our work."', fontSize: '16px' },
  { id: '68', bg: '/assets/18.png', text: '"At QuickCart, we were spending too much time answering the same questions. The AI automation workflow made handling customer enquiries easier."', fontSize: '14px' },
  { id: '69', bg: '/assets/19.webp', text: '"We wanted a stronger online presence for GreenLeaf Organics. AdNest helped us bring our website and digital marketing efforts together."', fontSize: '14px' },
  { id: '70', bg: '/assets/20.png', text: '"Working with AdNest on our digital marketing strategy for PixelCraft was a good experience. They listened to our ideas and kept things straightforward."', fontSize: '12px' }
];


  const activeReview = avatars[activeIndex];

  const handlePrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? avatars.length - 1 : current - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((current) =>
      current === avatars.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section
      style={{
        width: '100%',
        backgroundColor: '#FBFADD',
        padding: '60px 20px 80px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* ORIGINAL TESTIMONIALS HEADER */}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '20px',
          marginBottom: '35px',
        }}
      >
        <div className="testimonials-tag">

        </div>

        <motion.h2
          className="testimonials-title"
          style={{
            width: '100%',
            fontSize: '80px',
            lineHeight: '88px',
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
          variants={{
            visible: { transition: { staggerChildren: 0.05 } },
            hidden: {}
          }}
        >
         {"What Our Clients Say About AdNest".split(" ").map((word, i, arr) => (
            <React.Fragment key={i}>
              <span
                style={{
                  overflow: 'hidden',
                  display: 'inline-flex',
                  verticalAlign: 'bottom',
                  
                }}
              >
                <motion.span
                  variants={{
                    hidden: { y: '100%', opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }
                  }}
                >
                  {word}
                </motion.span>
              </span>
              {i < arr.length - 1 && ' '}
            </React.Fragment>
          ))}
        </motion.h2>

        <motion.p
          className="testimonials-subtitle"
          style={{
            width: '100%',
            maxWidth: '100%',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Discover how AdNest helps businesses strengthen their online presence through digital marketing strategy, creative content, and performance-focused solutions.
        </motion.p>
      </div>

      {/* PHONE DISPLAY */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        style={{
          width: '100%',
          maxWidth: '340px',
          height: '650px',
          padding: '9px',
          boxSizing: 'border-box',
          background: 'linear-gradient(145deg, #34383D, #080A0D 45%, #30343A)',
          borderRadius: '48px',
          border: '2px solid #111418',
          boxShadow: '0 22px 45px rgba(0, 0, 0, 0.24), inset 0 0 0 2px #555B60',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        {/* PHONE SIDE BUTTONS */}
        <div
          style={{
            position: 'absolute',
            left: '-5px',
            top: '125px',
            width: '4px',
            height: '55px',
            borderRadius: '4px 0 0 4px',
            backgroundColor: '#555B60',
          }}
        />

        <div
          style={{
            position: 'absolute',
            right: '-5px',
            top: '150px',
            width: '4px',
            height: '75px',
            borderRadius: '0 4px 4px 0',
            backgroundColor: '#555B60',
          }}
        />

        {/* WHITE SCREEN */}
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#FFFFFF',
            borderRadius: '38px',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxSizing: 'border-box',
            padding: '42px 20px 20px',
          }}
        >
          {/* PHONE NOTCH */}
          <div
            style={{
              position: 'absolute',
              top: '9px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '90px',
              height: '22px',
              backgroundColor: '#050505',
              borderRadius: '20px',
              zIndex: 5,
            }}
          />

          {/* PHONE HEADER */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              marginBottom: '22px',
            }}
          >
            <div
              style={{
                fontSize: '10px',
                color: '#20A889',
                border: '1px solid #B9E5D9',
                borderRadius: '20px',
                padding: '5px 12px',
                marginBottom: '13px',
                backgroundColor: '#F0FAF6',
              }}
            >
              / Testimonial
            </div>

            <h3
              style={{
                color: '#172B29',
                fontSize: '23px',
                lineHeight: '1.2',
                fontWeight: 600,
                margin: '0 0 12px',
                letterSpacing: '-0.7px',
              }}
            >
              What Our Clients Say About AdNest
            </h3>

            <p
              style={{
                color: '#777F7D',
                fontSize: '10px',
                lineHeight: '1.6',
                margin: 0,
              }}
            >
              Client feedback on our digital marketing, creative content, and business growth services.
            </p>
          </div>

          {/* CUSTOMER REVIEW CARD */}
          <div
            style={{
              width: '100%',
              flex: 1,
              minHeight: 0,
              backgroundColor: '#FFFFFF',
              borderRadius: '18px',
              padding: '17px 14px',
              boxSizing: 'border-box',
              boxShadow: '0 5px 22px rgba(0, 0, 0, 0.07)',
              border: '1px solid #F0F0F0',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    color: '#20A889',
                    fontSize: '34px',
                    lineHeight: '1',
                    fontWeight: 700,
                    marginBottom: '18px',
                  }}
                >
                  ❞
                </div>

                <p
                  style={{
                    color: '#202B29',
                    fontSize: '14px',
                    lineHeight: '1.65',
                    fontWeight: 500,
                    margin: '0 0 22px',
                    textAlign: 'left',
                  }}
                >
                  {activeReview.text}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginTop: 'auto',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      minWidth: '38px',
                      borderRadius: '50%',
                      backgroundImage: `url('${activeReview.bg}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundColor: '#E8F2ED',
                    }}
                  />

                  <div>
                    <div
                      style={{
                        color: '#202B29',
                        fontSize: '11px',
                        fontWeight: 600,
                        marginBottom: '3px',
                      }}
                    >
                      Client Feedback
                    </div>

                    <div
                      style={{
                        color: '#858B89',
                        fontSize: '10px',
                      }}
                    >
                      Happy Client
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* REVIEW NAVIGATION */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '13px',
              marginTop: '17px',
            }}
          >
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous review"
              style={{
                width: '34px',
                height: '34px',
                minWidth: '34px',
                borderRadius: '50%',
                border: '1px solid #E1E5E3',
                backgroundColor: '#FFFFFF',
                color: '#024F47',
                fontSize: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              ‹
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                flex: 1,
              }}
            >
              {avatars.map((av, index) => (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show review ${index + 1}`}
                  style={{
                    width: activeIndex === index ? '17px' : '6px',
                    height: '6px',
                    padding: 0,
                    border: 'none',
                    borderRadius: '20px',
                    backgroundColor:
                      activeIndex === index ? '#20A889' : '#C8D0CC',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              style={{
                width: '34px',
                height: '34px',
                minWidth: '34px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#20A889',
                color: '#FFFFFF',
                fontSize: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              ›
            </button>
          </div>

          {/* PHONE HOME INDICATOR */}
          <div
            style={{
              position: 'absolute',
              bottom: '7px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '75px',
              height: '4px',
              borderRadius: '10px',
              backgroundColor: '#202020',
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
