import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllProducts } from "../../services/product";
import "./BestSeller.css";

const BestSeller = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getAllProducts();
    setProducts(data.slice(0, 4)); // first 4 as best sellers
    setLoading(false);
  };

  if (loading) return null; // or a skeleton loader later

  return (
    <section className="best-seller">
      <h2>Best Sellers</h2>

      <div className="best-grid">
        {products.map((product) => (
          <div className="best-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>₹ {product.price}</p>
            <Link to={`/product/${product.id}`}>
              <button>View Product</button>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;