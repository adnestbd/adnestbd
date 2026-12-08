
import { useState, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CONTACT_EMAIL = "hello@adnestbd.com";
const WHATSAPP_NUMBER = "8801306247135";

const contactLetters = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const letterAnimation = {
  hidden: {
    opacity: 0,
    scale: 0.15,
    y: 35,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function ContactGrowlio() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  useEffect(() => {
    const handlePackageSelected = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setMessage(customEvent.detail);
    };

    window.addEventListener("adnest-package-selected", handlePackageSelected);

    return () => {
      window.removeEventListener("adnest-package-selected", handlePackageSelected);
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to send your message.");
      }

      setShowSuccessPopup(true);

      // Track successful contact form submission in Google Tag Manager
      const w = window as Window & {
        dataLayer?: Record<string, unknown>[];
      };

      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "adnest_lead",
      });

      setSubmitStatus("");
      setFirstName("");
      setLastName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Contact form submission failed:", error);
      setSubmitStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="adnest-contact-section" id="contact">
      <div className="adnest-contact-container">
        {/* Animated CONTACT heading */}
        <motion.div
          className="adnest-contact-word"
          aria-label="Contact"
          variants={contactLetters}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {"CONTACT".split("").map((letter, index) => (
            <motion.span
              key={`${letter}-${index}`}
              variants={letterAnimation}
              aria-hidden="true"
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        {/* Contact form panel */}
        <motion.div
          className="adnest-contact-panel"
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.8,
            delay: 0.25,
            ease: "easeOut",
          }}
        >
          <div className="adnest-contact-panel-inner">
            {/* Left side */}
            <div className="adnest-contact-info">
              <p className="adnest-contact-eyebrow">
                LET'S WORK TOGETHER
              </p>

              <h2>
                Have a project
                <br />
                in mind?
              </h2>

              <p className="adnest-contact-description">
                Tell us about your business, your goals, and what
                you want to achieve. Let's create something that
                makes a real difference.
              </p>

              <div className="adnest-contact-details">
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  +880 1306-247135
                </a>
              </div>

              <div className="adnest-contact-bottom-text">
                <span>ADNEST BD</span>
                <span>BUILD. GROW. SCALE.</span>
              </div>
            </div>

            {/* Right side form */}
            <div className="adnest-contact-form-wrapper">
              <form
                className="adnest-contact-form"
                onSubmit={handleSubmit}
              >
                <div className="adnest-contact-name-row">
                  <div className="adnest-contact-field">
                    <label htmlFor="adnest-first-name">
                      First Name
                    </label>

                    <input
                      id="adnest-first-name"
                      type="text"
                      placeholder="John"
                      value={firstName}
                      onChange={(event) =>
                        setFirstName(event.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="adnest-contact-field">
                    <label htmlFor="adnest-last-name">
                      Last Name
                    </label>

                    <input
                      id="adnest-last-name"
                      type="text"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(event) =>
                        setLastName(event.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <div className="adnest-contact-field">
                  <label htmlFor="adnest-email">
                    Email Address
                  </label>

                  <input
                    id="adnest-email"
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    required
                  />
                </div>

                <div className="adnest-contact-field">
                  <label htmlFor="adnest-message">
                    Your Message
                  </label>

                  <textarea
                    id="adnest-message"
                    placeholder="Tell us about your project..."
                    rows={4}
                    value={message}
                    onChange={(event) =>
                      setMessage(event.target.value)
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="adnest-contact-submit"
                  disabled={isSubmitting}
                >
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>

                  <span className="adnest-contact-submit-icon">
                    <ArrowRight size={19} />
                  </span>
                </button>

                <p className="adnest-contact-form-note" role="status" aria-live="polite">
                  {submitStatus || "Your message will be sent securely to AdNest BD."}
                </p>
              </form>
            </div>
          </div>
        </motion.div>
      </div>

      {showSuccessPopup && (
        <div className="adnest-success-overlay">
          <div
            className="adnest-success-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="adnest-success-title"
          >
            <div className="adnest-success-icon">✓</div>

            <h2 id="adnest-success-title">
              Message sent successfully!
            </h2>

            <p>
              Thank you for contacting AdNest BD. We'll get back to you soon.
            </p>

            <button
              type="button"
              onClick={() => setShowSuccessPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style>{`
        .adnest-contact-section {
          position: relative;
          width: 100%;
          background: #080808;
          color: #ffffff;
          padding: 120px 6% 110px;
          overflow: hidden;
          font-family: inherit;
        }

        .adnest-contact-container {
          position: relative;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* Large CONTACT typography */
        .adnest-contact-word {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          margin-bottom: -4.5%;
          font-size: clamp(5rem, 19vw, 17rem);
          font-weight: 800;
          line-height: 0.85;
          letter-spacing: -0.075em;
          white-space: nowrap;
          color: #ffffff;
          pointer-events: none;
        }

        .adnest-contact-word span {
          display: inline-block;
          transform-origin: center bottom;
          will-change: transform, opacity;
        }

        /* Green panel */
        .adnest-contact-panel {
          position: relative;
          z-index: 2;
          width: 100%;
          background: #024F47;
          border: 1px solid rgba(32, 168, 137, 0.45);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 30px 100px rgba(0, 0, 0, 0.35);
        }

        .adnest-contact-panel-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          padding: 75px 8%;
        }

        /* Left content */
        .adnest-contact-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .adnest-contact-eyebrow {
          margin: 0 0 25px;
          color: #20A889;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.2em;
        }

        .adnest-contact-info h2 {
          margin: 0;
          color: #ffffff;
          font-size: clamp(2.7rem, 5vw, 5rem);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.055em;
        }

        .adnest-contact-description {
          max-width: 420px;
          margin: 28px 0 35px;
          color: rgba(255, 255, 255, 0.72);
          font-size: 15px;
          line-height: 1.8;
        }

        .adnest-contact-details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
        }

        .adnest-contact-details a {
          color: #ffffff;
          font-size: 14px;
          text-decoration: none;
          transition: color 0.25s ease;
          overflow-wrap: anywhere;
        }

        .adnest-contact-details a:hover {
          color: #20A889;
        }

        .adnest-contact-bottom-text {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-top: auto;
          padding-top: 60px;
          color: rgba(255, 255, 255, 0.45);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
        }

        /* Form */
        .adnest-contact-form-wrapper {
          min-width: 0;
        }

        .adnest-contact-form {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .adnest-contact-name-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .adnest-contact-field {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 0;
        }

        .adnest-contact-field label {
          color: rgba(255, 255, 255, 0.85);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .adnest-contact-field input,
        .adnest-contact-field textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 15px 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 4px;
          outline: none;
          background: rgba(0, 0, 0, 0.12);
          color: #ffffff;
          font: inherit;
          font-size: 14px;
          transition:
            border-color 0.25s ease,
            background 0.25s ease;
        }

        .adnest-contact-field input {
          height: 50px;
        }

        .adnest-contact-field textarea {
          min-height: 130px;
          resize: vertical;
        }

        .adnest-contact-field input::placeholder,
        .adnest-contact-field textarea::placeholder {
          color: rgba(255, 255, 255, 0.42);
        }

        .adnest-contact-field input:focus,
        .adnest-contact-field textarea:focus {
          border-color: #20A889;
          background: rgba(0, 0, 0, 0.2);
        }

        /* Permission checkbox */
        .adnest-contact-permission {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: rgba(255, 255, 255, 0.65);
          font-size: 12px;
          line-height: 1.6;
          cursor: pointer;
        }

        .adnest-contact-permission input {
          flex: 0 0 auto;
          width: 16px;
          height: 16px;
          margin: 1px 0 0;
          accent-color: #20A889;
          cursor: pointer;
        }

        /* Submit button */
        .adnest-contact-submit {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          width: 100%;
          min-height: 58px;
          padding: 8px 9px 8px 22px;
          border: none;
          border-radius: 4px;
          background: #20A889;
          color: #ffffff;
          font: inherit;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition:
            background 0.25s ease,
            transform 0.25s ease;
        }

        .adnest-contact-submit:hover {
          background: #179879;
          transform: translateY(-2px);
        }

        .adnest-contact-submit-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 42px;
          height: 42px;
          border-radius: 3px;
          background: #024F47;
          transition: transform 0.25s ease;
        }

        .adnest-contact-submit:hover
        .adnest-contact-submit-icon {
          transform: translateX(3px);
        }

        .adnest-contact-form-note {
          margin: -10px 0 0;
          color: rgba(255, 255, 255, 0.45);
          font-size: 11px;
          line-height: 1.5;
        }

        /* Success popup */
        .adnest-success-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(5px);
        }

        .adnest-success-popup {
          width: 100%;
          max-width: 420px;
          padding: 40px 30px;
          border-radius: 12px;
          background: #FBFADD;
          color: #034E47;
          text-align: center;
          box-shadow: 0 20px 70px rgba(0, 0, 0, 0.3);
          animation: adnestPopupIn 0.3s ease;
        }

        .adnest-success-icon {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 65px;
          height: 65px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: #20A889;
          color: white;
          font-size: 36px;
          font-weight: 700;
        }

        .adnest-success-popup h2 {
          margin: 0 0 12px;
          font-size: 24px;
          font-weight: 700;
        }

        .adnest-success-popup p {
          margin: 0 0 25px;
          font-size: 14px;
          line-height: 1.7;
        }

        .adnest-success-popup button {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 5px;
          background: #034E47;
          color: white;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }

        .adnest-success-popup button:hover {
          background: #20A889;
        }

        @keyframes adnestPopupIn {
          from {
            opacity: 0;
            transform: translateY(15px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        /* Tablet */
        @media (max-width: 900px) {
          .adnest-contact-section {
            padding: 100px 5% 80px;
          }

          .adnest-contact-panel-inner {
            gap: 45px;
            padding: 55px 6%;
          }

          .adnest-contact-word {
            font-size: clamp(5rem, 18vw, 11rem);
            margin-bottom: -3%;
          }

          .adnest-contact-info h2 {
            font-size: clamp(2.5rem, 6vw, 4rem);
          }
        }

        /* Mobile */
        @media (max-width: 650px) {
          .adnest-contact-section {
            padding: 75px 5% 65px;
          }

          .adnest-contact-word {
            font-size: clamp(3.4rem, 17vw, 7rem);
            letter-spacing: -0.07em;
            margin-bottom: -1%;
          }

          .adnest-contact-panel-inner {
            grid-template-columns: 1fr;
            gap: 45px;
            padding: 38px 7%;
          }

          .adnest-contact-info h2 {
            font-size: clamp(2.7rem, 11vw, 4rem);
          }

          .adnest-contact-description {
            margin: 22px 0 28px;
            font-size: 14px;
          }

          .adnest-contact-bottom-text {
            padding-top: 35px;
          }

          .adnest-contact-form {
            gap: 20px;
          }

          .adnest-contact-name-row {
            gap: 14px;
          }

          .adnest-contact-field input,
          .adnest-contact-field textarea {
            padding: 13px;
          }
        }

        /* Small mobile */
        @media (max-width: 380px) {
          .adnest-contact-word {
            font-size: 16vw;
          }

          .adnest-contact-name-row {
            grid-template-columns: 1fr;
          }

          .adnest-contact-panel-inner {
            padding: 30px 6%;
          }
        }

        /* Reduced motion accessibility */
        @media (prefers-reduced-motion: reduce) {
          .adnest-contact-word span {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
}
