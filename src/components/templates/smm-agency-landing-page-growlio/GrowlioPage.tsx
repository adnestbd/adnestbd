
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
      </main>
    </MotionConfig>
  );
}
