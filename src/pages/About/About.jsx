import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-overlay">
          <h4>OUR STORY</h4>
          <h1>Weaving Tradition Into Every Thread</h1>
          <p>
            Celebrating the art of Indian craftsmanship since day one —
            bringing timeless elegance to your wardrobe.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop"
            alt="Saree craftsmanship"
          />
        </div>
        <div className="story-text">
          <h4>WHO WE ARE</h4>
          <h2>Tradition Meets Trend</h2>
          <p>
            Saree Elegance was born out of a love for India's rich textile
            heritage. We work directly with skilled artisans and weavers
            across the country to bring you handcrafted sarees, lehengas,
            and kurtis that honor tradition while embracing modern style.
          </p>
          <p>
            Every piece in our collection is chosen with care — from the
            fabric to the finish — so you get authentic craftsmanship,
            not mass production.
          </p>
          <Link to="/shop">
            <button className="about-btn">Explore Collection</button>
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <h2>Why Choose Us</h2>
        <p className="values-subtext">
          What makes every Saree Elegance piece worth wearing
        </p>

        <div className="values-grid">
          <div className="value-card">
            <span className="value-icon">🧵</span>
            <h3>Authentic Craft</h3>
            <p>Handpicked quality fabrics sourced directly from artisans.</p>
          </div>

          <div className="value-card">
            <span className="value-icon">🚚</span>
            <h3>Free Shipping</h3>
            <p>Complimentary delivery on all orders above ₹999.</p>
          </div>

          <div className="value-card">
            <span className="value-icon">🔄</span>
            <h3>Easy Returns</h3>
            <p>7-day hassle-free returns, no questions asked.</p>
          </div>

          <div className="value-card">
            <span className="value-icon">🔒</span>
            <h3>Secure Payment</h3>
            <p>100% protected checkout for peace of mind.</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats">
        <div className="stat-item">
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>
        <div className="stat-item">
          <h2>500+</h2>
          <p>Unique Designs</p>
        </div>
        <div className="stat-item">
          <h2>50+</h2>
          <p>Artisan Partners</p>
        </div>
        <div className="stat-item">
          <h2>4.8★</h2>
          <p>Average Rating</p>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Ready to Find Your Perfect Saree?</h2>
        <p>Explore our latest collection and discover a piece made for you.</p>
        <Link to="/shop">
          <button className="about-btn">Shop Now</button>
        </Link>
      </section>
    </div>
  );
};

export default About;