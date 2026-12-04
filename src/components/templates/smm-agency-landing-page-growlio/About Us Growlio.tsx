
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const About = () => {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);

      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const baseWidth = 1600;
        let newScale = screenWidth / baseWidth;

        if (newScale > 1.2) newScale = 1.2;

        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      style={
        isMobile
          ? {
              ...styles.fullWidthWrapper,
              height: "auto",
              minHeight: "100vh",
              paddingBottom: "0",
            }
          : {
              ...styles.fullWidthWrapper,
              height: `${889 * scale}px`,
              minHeight: "100vh",
            }
      }
    >
      <div
        style={
          isMobile
            ? {
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }
            : {
                ...styles.container,
                transform: `scale(${scale})`,
              }
        }
      >
        {/* Client logos */}
        <div
          style={
            isMobile
              ? {
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "24px",
                  width: "100%",
                  padding: "20px",
                  boxSizing: "border-box",
                  marginTop: "20px",
                }
              : styles.logosRow
          }
        >
          {/* Klarna */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                fontSize: "22px",
                color: "var(--growlio-surface-4)",
                letterSpacing: 0,
              }}
            >
              Klarna
            </span>

            <div
              style={{
                width: "4px",
                height: "4px",
                backgroundColor: "var(--growlio-surface-4)",
                borderRadius: "50%",
                marginLeft: "2px",
                alignSelf: "flex-end",
                marginBottom: "6px",
              }}
            />
          </div>

          {/* Amazon */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              position: "relative",
              marginTop: "-4px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                fontSize: "24px",
                color: "var(--growlio-surface-4)",
                letterSpacing: 0,
                lineHeight: "22px",
              }}
            >
              amazon
            </span>

            <svg
              viewBox="0 0 100 30"
              width="60"
              height="18"
              style={{
                position: "absolute",
                bottom: "-12px",
                left: "2px",
              }}
            >
              <path
                d="M 0 15 Q 30 30 70 10 Q 55 25 80 15 Q 85 5 95 0 Q 95 15 80 20 Q 55 35 0 15 Z"
                fill="var(--growlio-surface-4)"
              />
            </svg>
          </div>

          {/* Notion */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <div
              style={{
                width: "22px",
                height: "22px",
                border: "2px solid var(--growlio-surface-4)",
                borderRadius: "4px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "var(--growlio-surface-4)",
                  marginTop: "1px",
                }}
              >
                N
              </span>
            </div>

            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: "20px",
                color: "var(--growlio-surface-4)",
                letterSpacing: 0,
              }}
            >
              Notion
            </span>
          </div>

          {/* Microsoft */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "2px",
                width: "20px",
                height: "20px",
              }}
            >
              <div style={{ backgroundColor: "var(--growlio-surface-4)" }} />
              <div style={{ backgroundColor: "var(--growlio-surface-4)" }} />
              <div style={{ backgroundColor: "var(--growlio-surface-4)" }} />
              <div style={{ backgroundColor: "var(--growlio-surface-4)" }} />
            </div>

            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
                fontSize: "20px",
                color: "var(--growlio-surface-4)",
                letterSpacing: 0,
              }}
            >
              Microsoft
            </span>
          </div>

          {/* Mercury */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--growlio-surface-4)"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              <path d="M2 12h20" />
            </svg>

            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 500,
                fontSize: "15px",
                color: "var(--growlio-surface-4)",
                letterSpacing: 0,
              }}
            >
              MERCURY
            </span>
          </div>

          {/* Vercel */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="var(--growlio-surface-4)"
            >
              <path d="M12 2L24 22H0L12 2Z" />
            </svg>

            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                fontSize: "20px",
                color: "var(--growlio-surface-4)",
                letterSpacing: 0,
              }}
            >
              Vercel
            </span>
          </div>

          {/* Groupon */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 800,
                fontSize: "20px",
                color: "var(--growlio-surface-4)",
                letterSpacing: 0,
              }}
            >
              GROUPON
            </span>
          </div>
        </div>

        {/* About AdNest section */}
        <section
          className="adnest-about-design"
          style={
            isMobile
              ? {
                  width: "100%",
                  minHeight: "auto",
                }
              : styles.aboutSection
          }
          
        >
          {/* About Us tag - mobile only */}
<div className="about-mobile-tag">

</div>
          {/* About title */}
          <div className="adnest-about-title-area">
            <motion.h2
              className="adnest-about-title"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.055,
                  },
                },
              }}
            >
              {"About AdNest".split("").map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 25,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.55,
                        ease: "easeOut",
                      },
                    },
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </motion.h2>

            {/* Circular AdNest stamp */}
            <div className="adnest-about-stamp">
              <svg viewBox="0 0 150 150">
                <defs>
                  <path
                    id="adnest-about-stamp-path"
                    d="M75,75 m-55,0 a55,55 0 1,1 110,0 a55,55 0 1,1 -110,0"
                  />
                </defs>

                <circle
                  cx="75"
                  cy="75"
                  r="65"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <text className="adnest-about-stamp-text">
                  <textPath href="#adnest-about-stamp-path">
                    ADNEST BD • DIGITAL MARKETING AGENCY • EST. 2024 •
                  </textPath>
                </text>

                <path
                  d="M75 43 V103"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <path
                  d="M68 94 L75 104 L82 94"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>

          {/* Sidebar and main copy */}
          <div className="adnest-about-content">
            <aside className="adnest-about-sidebar">
              <div className="adnest-about-sidebar-group">
                <h3>FOUNDERS</h3>

                <a href="#contact">
                  TANVIR KABIR MOON <span>→</span>
                </a>


              </div>

              <div className="adnest-about-sidebar-group">
                <h3>SOCIAL:</h3>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FACEBOOK
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LINKEDIN
                </a>

                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YOUTUBE
                </a>
              </div>

              <div className="adnest-about-sidebar-group">
                <h3>CONTACT:</h3>

                <a href="mailto:hello@adnestbd.com">
                  HELLO@ADNESTBD.COM
                </a>
              </div>

              <div className="adnest-about-sidebar-dot" />
            </aside>

            <div className="adnest-about-main">
              <motion.h2
                className="adnest-about-statement"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.7 }}
              >
                Our collective experiences are what led us to
                a moment of objection.
              </motion.h2>

              <div className="adnest-about-paragraphs">
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  A realization that creative work can be sharper,
                  bolder, and more human. We believe that art can
                  be functional and strategy can be beautiful.
                  That every challenge can be solved through
                  collaboration and research with a phenomenon
                  called “thinking before you speak.” And while
                  we’re thinking, we’re listening to the world
                  around us. We soak up trends, ideas, and all
                  the feels, immersing ourselves in art, because
                  that’s what we make.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Our studio finds power in culture and those
                  who want to redefine it. Real people and voices
                  that don’t sound the same. Because once the
                  minds behind the work become different, the
                  work will follow. We believe that equal
                  representation is our resilience, and the
                  guiding force for everything we do.
                </motion.p>
              </div>
            </div>
          </div>

          {/* Typographic banner */}
          <div className="adnest-about-banner" aria-hidden="true">
            <div className="adnest-about-banner-content">
              <div className="adnest-about-banner-row">
                <span>ADNEST</span>
                <span className="outline">CREATIVE</span>
                <span>ADNEST</span>
                <span className="outline">STRATEGY</span>
              </div>

              <div className="adnest-about-banner-row">
                <span className="outline">ADNEST</span>
                <span>CREATIVE</span>
                <span className="outline">ADNEST</span>
                <span>STRATEGY</span>
              </div>

              <div className="adnest-about-banner-row">
                <span>ADNEST</span>
                <span className="outline">CREATIVE</span>
                <span>ADNEST</span>
                <span className="outline">STRATEGY</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Goudy+Bookletter+1911&display=swap');

        .adnest-about-design {
          --about-bg: #FBFADD;
          --about-green: #024F47;

          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          background: var(--about-bg);
          color: var(--about-green);
          border-top: 2px solid var(--about-green);
          border-bottom: 2px solid var(--about-green);
          font-family: Arial, Helvetica, sans-serif;
        }

        .adnest-about-design *,
        .adnest-about-design *::before,
        .adnest-about-design *::after {
          box-sizing: border-box;
        }

        /* TITLE AREA */
        .adnest-about-title-area {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 215px;
          padding: 0 2.5%;
          border-bottom: 1.5px solid var(--about-green);
        }

        .adnest-about-title {
          display: flex;
          align-items: center;
          margin: 0;
          font-family: "Goudy Bookletter 1911", Georgia, serif;
          font-size: 94px;
          font-weight: 700;
          line-height: 80px;
          color: #024f47;
          letter-spacing: normal;
          white-space: nowrap;
        }

        .adnest-about-title span {
          display: inline-block;
        }

        /* CIRCULAR STAMP */
        .adnest-about-stamp {
          position: absolute;
          top: 50%;
          right: 3%;
          width: 125px;
          height: 125px;
          transform: translateY(-50%);
          color: #AB4339;
        }

        .adnest-about-stamp svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .adnest-about-stamp-text {
          fill: currentColor;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.7px;
        }

        /* CONTENT */
        .adnest-about-content {
          display: grid;
          grid-template-columns: 22% 1fr;
          gap: 5.5%;
          width: 100%;
          padding: 40px 2.5% 25px;
        }

        .adnest-about-sidebar {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
          min-height: 350px;
          padding-right: 25px;
          border-right: 1px solid var(--about-green);
        }

        .adnest-about-sidebar-group {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .adnest-about-sidebar-group h3 {
          margin: 0 0 3px;
         color: #AB4339;
          font-size: 12px;
          font-weight: 800;
          line-height: 1.2;
        }

        .adnest-about-sidebar-group a {
          color: var(--about-green);
          font-size: 12px;
          font-weight: 500;
          line-height: 1.3;
          text-decoration: none;
        }

        .adnest-about-sidebar-group a span {
          display: inline-block;
          transition: transform 0.2s ease;
        }

        .adnest-about-sidebar-group a:hover span {
          transform: translateX(4px);
        }

        .adnest-about-sidebar-dot {
          position: absolute;
          right: 22%;
          bottom: 25px;
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: var(--about-green);
        }

        .adnest-about-main {
          min-width: 0;
        }

        .adnest-about-statement {
          max-width: 1000px;
          margin: 0 0 25px;
          color: var(--about-green);
          font-family: var(--font-display), Georgia, "Times New Roman", serif;
          font-size: clamp(36px, 5.1vw, 72px);
          font-weight: 400;
          line-height: 1.08;
          letter-spacing: -0.045em;
        }

        .adnest-about-paragraphs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 7%;
        }

        .adnest-about-paragraphs p {
          margin: 0;
          color: var(--about-green);
          font-size: 13px;
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: 0.02em;
        }

        /* FULL-WIDTH DESKTOP BANNER */
        .adnest-about-banner {
          position: relative;
          left: 50%;
          transform: translateX(-50%);
          width: 100vw;
          max-width: 100vw;
          height: 185px;
          margin: 0 0 18px;
          overflow: hidden;
          background: var(--about-green);
        }

        .adnest-about-banner-content {
          position: absolute;
          top: -75px;
          left: -8%;
          display: flex;
          flex-direction: column;
          gap: 0;
          width: 120%;
          transform: rotate(-8deg);
        }

        .adnest-about-banner-row {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 30px;
          width: max-content;
          color: var(--about-bg);
          font-family: var(--font-display), Georgia, "Times New Roman", serif;
          font-size: clamp(60px, 8vw, 120px);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.06em;
          white-space: nowrap;
        }

        .adnest-about-banner-row:nth-child(even) {
          margin-left: -200px;
        }

        .adnest-about-banner-row .outline {
          color: transparent;
          -webkit-text-stroke: 1.5px var(--about-bg);
        }

        /* TABLET */
        @media (max-width: 900px) {
          .adnest-about-title-area {
            height: 175px;
          }

          .adnest-about-title {
            font-size: 94px;
            line-height: 80px;
          }

          .adnest-about-stamp {
            width: 100px;
            height: 100px;
            color: #AB4339;
          }

          .adnest-about-statement {
            font-size: clamp(32px, 5.5vw, 52px);
          }

          .adnest-about-paragraphs {
            gap: 5%;
          }

          .adnest-about-paragraphs p {
            font-size: 11px;
          }

          .adnest-about-sidebar-group a {
            font-size: 10px;
          }

          .adnest-about-banner {
            height: 150px;
          }
        }

        /* MOBILE */
        @media (max-width: 768px) {
        /* ABOUT US TAG */
.about-mobile-tag {
  display: none;
}

.about-tag-dot {
  width: 6px;
  height: 6px;
  background: #024F47;
  border-radius: 50%;
  flex-shrink: 0;
}

.about-tag-text {
  color: #024F47;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}


          .adnest-about-title-area {
            height: 115px;
            padding: 0 4%;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
          }

          .adnest-about-title {
            display: flex;
            align-items: center;
            justify-content: center;
            width: calc(100% - 52px);
            margin: 0;
            font-size: clamp(28px, 8vw, 48px);
            line-height: 1;
            letter-spacing: -1.5px;
            white-space: nowrap;
          }

          .adnest-about-stamp {
            position: absolute;
            top: 50%;
            right: 3%;
            width: 44px;
            height: 44px;
            transform: translateY(-50%);
          }

          .adnest-about-stamp-text {
            font-size: 10px;
            letter-spacing: 1px;
          }

          .adnest-about-content {
            display: flex;
            flex-direction: column;
            gap: 28px;
            padding: 25px 5% 22px;
          }

          .adnest-about-sidebar {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 18px 12px;
            min-height: auto;
            padding: 0 0 20px;
            border-right: none;
            border-bottom: 1px solid var(--about-green);
          }

          .adnest-about-sidebar-group h3 {
            font-size: 10px;
          }

          .adnest-about-sidebar-group a {
            font-size: 9px;
          }

          .adnest-about-sidebar-dot {
            display: none;
          }

          .adnest-about-statement {
            margin-bottom: 22px;
            font-size: clamp(32px, 8.5vw, 45px);
            line-height: 1.1;
          }

          .adnest-about-paragraphs {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .adnest-about-paragraphs p {
            font-size: 12px;
            line-height: 1.6;
          }

          /* MOBILE BANNER */
          .adnest-about-banner {
            position: relative;
            left: auto;
            transform: none;
            width: 100%;
            max-width: 100%;
            height: 125px;
            margin: 0 0 12px;
            overflow: hidden;
          }

          .adnest-about-banner-content {
            position: absolute;
            top: -25px;
            left: -15%;
            width: 130%;
            transform: rotate(-8deg);
          }

          .adnest-about-banner-row {
            font-size: clamp(42px, 12vw, 65px);
            gap: 18px;
            line-height: 0.95;
            letter-spacing: -0.06em;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .adnest-about-design * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
};

const styles = {
  fullWidthWrapper: {
    width: "100%",
    backgroundColor: "var(--growlio-green-3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: "1600px",
    height: "889px",
    position: "relative",
    transformOrigin: "center center",
    flexShrink: 0,
  },
  logosRow: {
    display: "flex",
    flexDirection: "row" as const,
    alignItems: "center",
    justifyContent: "center",
    gap: "46px",
    position: "absolute" as const,
    width: "1056px",
    height: "33px",
    left: "50%",
    transform: "translateX(-50%)",
    top: "50px",
  },
  aboutSection: {
    position: "absolute" as const,
    width: "1600px",
    height: "756px",
    left: "0px",
    top: "133px",
  },
};

export default About;
