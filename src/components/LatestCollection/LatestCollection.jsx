import { useEffect, useState } from "react";
import { getAllProducts } from "../../services/product";
import { Link } from "react-router-dom";
import "./LatestCollection.css";

const LatestCollection = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts().then((data) => {
      // newest first — adjust sort key if your table has created_at
      const latest = [...data].reverse().slice(0, 8);
      setProducts(latest);
    });
  }, []);

  return (
    <section className="latest-collection">
      <h2>Just Landed</h2>
      <p>Fresh arrivals, straight from the loom</p>

      <div className="product-grid">
        {products.map((product) => (
          <Link
            to={`/product/${product.id}`}
            key={product.id}
            className="product-card"
          >
            <img src={product.image} alt={product.title} />
            <h4>{product.title}</h4>
            <p>₹{product.price?.toLocaleString("en-IN")}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default LatestCollection;