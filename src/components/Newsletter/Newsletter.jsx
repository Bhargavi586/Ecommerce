import { useState } from "react";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email");
      return;
    }

    setMessage("Thanks for subscribing! 🎉");
    setEmail("");
  };

  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <h2>Subscribe To Our Newsletter</h2>

        <p>
          Get the latest saree collections, exclusive offers, and fashion
          updates directly in your inbox.
        </p>

        <form className="newsletter-box" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Subscribe</button>
        </form>

        {message && <p className="newsletter-message">{message}</p>}
      </div>
    </section>
  );
};

export default Newsletter;