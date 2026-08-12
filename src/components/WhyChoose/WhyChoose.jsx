import {
  FaTruck,
  FaShieldAlt,
  FaUndoAlt,
  FaAward,
} from "react-icons/fa";

import "./WhyChoose.css";

const WhyChoose = () => {
  return (

    <section className="whychoose">

      <div className="title">

        <h2>Why Choose Us</h2>

        <p>
          Experience premium quality sarees with trusted service
          and secure shopping.
        </p>

      </div>

      <div className="why-grid">

        <div className="why-card">

          <FaTruck className="why-icon" />

          <h3>Free Shipping</h3>

          <p>
            Enjoy free delivery on orders above ₹999.
          </p>

        </div>

        <div className="why-card">

          <FaShieldAlt className="why-icon" />

          <h3>Secure Payment</h3>

          <p>
            100% safe and secure online payment.
          </p>

        </div>

        <div className="why-card">

          <FaUndoAlt className="why-icon" />

          <h3>Easy Returns</h3>

          <p>
            Hassle-free return policy for eligible orders.
          </p>

        </div>

        <div className="why-card">

          <FaAward className="why-icon" />

          <h3>Premium Quality</h3>

          <p>
            Carefully selected sarees crafted with elegance.
          </p>

        </div>

      </div>

    </section>

  );
};

export default WhyChoose;