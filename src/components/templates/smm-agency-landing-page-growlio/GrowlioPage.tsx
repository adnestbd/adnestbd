
import Section0 from "./Header Growlio";
import Section1 from "./About Us Growlio";
import Section2 from "./Our Services Growlio";
import Section3 from "./Case Studies Growlio";
import Section4 from "./Why Choose Us Growlio";
import Section5 from "./Our Process Growlio";
import Section6 from "./Pricing Growlio";
import Section7 from "./Testimonials Growlio";
import Section8 from "./FAQ Growlio";
import Section9 from "./Footer Growlio";
import ContactGrowlio from "./contact";
import { MotionConfig } from "framer-motion";

export default function GrowlioPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen">
        <div id="header" data-growlio="Header">
          <Section0 />
        </div>

        <div id="about-us" data-growlio="About Us">
          <Section1 />
        </div>

        <div id="our-services" data-growlio="Our Services">
          <Section2 />
        </div>

        <div id="case-studies" data-growlio="Case Studies">
          <Section3 />
        </div>

        <div id="why-choose-us" data-growlio="Why Choose Us">
          <Section4 />
        </div>

        <div id="our-process" data-growlio="Our Process">
          <Section5 />
        </div>

        <div id="pricing" data-growlio="Pricing">
          <Section6 />
        </div>

        <div id="testimonials" data-growlio="Testimonials">
          <Section7 />
        </div>

        <div id="faq" data-growlio="FAQ">
          <Section8 />
        </div>

        <ContactGrowlio />

        <div id="footer" data-growlio="Footer">
          <Section9 />
        </div>
              <div id="footer" data-growlio="Footer">
          <Section9 />
        </div>

        
<a
  href="https://wa.me/8801306247135?text=Hello%20AdNest!%20I%20am%20interested%20in%20your%20services."
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat with AdNest on WhatsApp"
  style={{
    position: "fixed",
    right: "24px",
    bottom: "24px",
    width: "58px",
    height: "58px",
    borderRadius: "50%",
    backgroundColor: "#25D366",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 99999,
    boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
  }}
>
  <svg
    viewBox="0 0 32 32"
    width="34"
    height="34"
    fill="white"
    aria-hidden="true"
  >
    <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.61 4.46 1.67 6.33L3 29l6.83-1.79A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.7c-2.05 0-4.06-.55-5.82-1.6l-.42-.25-4.05 1.06 1.08-3.94-.27-.44A10.65 10.65 0 1 1 16 26.7zm5.85-7.98c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.11 1.32 3.32c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z" />
  </svg>
</a>


      </main>
    </MotionConfig>
  );
}
