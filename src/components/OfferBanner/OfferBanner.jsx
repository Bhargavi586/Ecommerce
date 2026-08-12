import { Link } from "react-router-dom";
import "./OfferBanner.css";

const OfferBanner = () => {
  return (
    <section className="offer-banner">
      <div className="offer-overlay">
        <h4>LIMITED TIME OFFER</h4>
        <h1>Flat 50% OFF</h1>
        <p>
          Celebrate every occasion with our premium saree collection.
          Hurry! Offer ends soon.
        </p>
        <Link to="/shop">
          <button>Shop Now</button>
        </Link>
      </div>
    </section>
  );
};

export default OfferBanner;