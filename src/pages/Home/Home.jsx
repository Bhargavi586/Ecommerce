import { useEffect, useState } from "react";
import {
  getProducts,
  getLatestProducts,
} from "../../services/product";
import "./Home.css";

const banners = [
  "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200",
  "https://images.unsplash.com/photo-1583391733956-6c77a8c0d0e4?w=1200",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1200",
];

const Home = () => {
  const [current, setCurrent] = useState(0);
  const [products, setProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    loadProducts();
    loadLatestProducts();

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data.slice(0, 8));
  };

  const loadLatestProducts = async () => {
    const data = await getLatestProducts();
    setLatestProducts(data);
  };

  return (
    <div className="home">

      {/* Hero Banner */}
      <section className="hero-banner">
        <img src={banners[current]} alt="Banner" />

        <div className="hero-content">
          <h1>New Festive Collection</h1>
          <p>Flat 30% OFF on Selected Sarees</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-grid">

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
              alt="Sarees"
            />
            <h3>Sarees</h3>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1594736797933-d0a06ba2d6f0?w=500"
              alt="Kurtis"
            />
            <h3>Kurtis</h3>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500"
              alt="Lehengas"
            />
            <h3>Lehengas</h3>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1583391733956-6c77a8c0d0e4?w=500"
              alt="Gowns"
            />
            <h3>Gowns</h3>
          </div>

        </div>
      </section>

      {/* Trending Collections */}
      <section className="trending">
        <h2>🔥 Trending Collections</h2>

        <div className="trending-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} />

              <h3>{product.title}</h3>

              <p className="price">₹{product.price}</p>

              <button>View Product</button>
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="new-arrivals">
        <h2>💖 New Arrivals</h2>

        <div className="trending-grid">
          {latestProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} />

              <h3>{product.title}</h3>

              <p className="price">₹{product.price}</p>

              <button>Shop Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Festival Offer Banner */}
      <section className="offer-banner">
        <div className="offer-content">
          <span className="offer-tag">LIMITED TIME OFFER</span>

          <h2>Festive Sale 2026</h2>

          <h1>UP TO 50% OFF</h1>

          <p>
            Discover the latest designer sarees, kurtis, lehengas and gowns at
            unbelievable prices.
          </p>

          <button>Shop Now</button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features">
        <h2>Why Shop With Us?</h2>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Free Shipping</h3>
            <p>Free delivery on all orders above ₹999.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Secure Payment</h3>
            <p>100% secure online payment with trusted gateways.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Premium Quality</h3>
            <p>Handpicked premium fabrics with latest fashion trends.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📞</div>
            <h3>24/7 Support</h3>
            <p>Our customer support team is always ready to help.</p>
          </div>

        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="newsletter-content">

          <h2>Subscribe to Our Newsletter</h2>

          <p>
            Get exclusive offers, latest collections and festive discounts
            directly to your inbox.
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email address"
            />

            <button type="submit">
              Subscribe
            </button>
          </form>

        </div>
      </section>

    </div>
  );
};

export default Home;