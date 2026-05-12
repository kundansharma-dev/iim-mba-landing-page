import { motion } from "framer-motion";
import heroImage from "../assets/mba.png";

function Hero() {
  return (
    <section className="hero" id="hero">

      {/* LEFT CONTENT */}
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <p className="hero-tag">
          IIM Sirmaur Online MBA
        </p>

        <h1>
          India's First <br />AI-Native MBA
          <br />
          for Working Professionals
        </h1>

        <p className="hero-text">
          Earn a prestigious MBA degree from IIM Sirmaur
          without quitting your job. Designed for future leaders.
        </p>

        {/* FEATURES */}
        <div className="hero-features">
          <span>🎓 IIM Alumni Status</span>
          <span>💻 Weekend Live Classes</span>
          <span>📍 Campus Immersion</span>
        </div>

        {/* CTA BUTTONS */}
        <div className="hero-buttons">

          <a href="#form">
            <button className="gold-btn">
              Download Brochure
            </button>
          </a>

          <a href="#form">
            <button className="outline-btn">
              Apply Now
            </button>
          </a>

        </div>

      </motion.div>

      {/* RIGHT IMAGE */}
      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <img
          src={heroImage}
          alt="IIM Sirmaur MBA Program"
          className="hero-image"
        />

      </motion.div>

    </section>
  );
}

export default Hero;