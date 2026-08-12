import "./Hero.css";

const Hero = () => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1600)",
      }}
    >
      <div className="hero-overlay">
        <span className="hero-tag">NEW COLLECTION</span>
        <h1>Elegance in Every Thread</h1>
        <p>
          Handcrafted sarees and lehengas that celebrate tradition with a
          modern touch.
        </p>
        <button className="hero-btn">Shop Now →</button>
      </div>
    </section>
  );
};

export default Hero;