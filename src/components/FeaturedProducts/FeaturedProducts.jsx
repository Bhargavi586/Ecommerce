import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaStar } from "react-icons/fa";
import { getAllProducts } from "../../services/product";
import { addToCart } from "../../services/cart";
import { addToWishlist } from "../../services/wishlist";
import QuickView from "../QuickView/QuickView";
import "./FeaturedProducts.css";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getAllProducts();
    setProducts(data.slice(0, 8));
  };

  const handleCart = async (product) => {
    if (!user) {
      alert("Please Login First");
      return;
    }

    const cartData = {
      user_id: user.id,
      product_id: product.id,
      quantity: 1,
    };

    const response = await addToCart(cartData);

    if (response) {
      alert("Added To Cart 🛒");
    } else {
      alert("Failed");
    }
  };

  const handleWishlist = async (product) => {
    if (!user) {
      alert("Please Login First");
      return;
    }

    const wishlistData = {
      user_id: user.id,
      product_id: product.id,
    };

    const response = await addToWishlist(wishlistData);

    if (response) {
      alert("Added To Wishlist ❤️");
    } else {
      alert("Failed");
    }
  };

  return (
    <section className="featured">
      <h2>Featured Products</h2>

      <div className="featured-grid">
        {products.map((product) => (
          <div className="featured-card" key={product.id}>
            <span className="offer">20% OFF</span>

            <FaHeart
              className="wishlist"
              onClick={() => handleWishlist(product)}
            />

            <img src={product.image} alt={product.title} />

            <h3>{product.title}</h3>

            <div className="rating">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>

            <h4>₹ {product.price}</h4>

            <div className="buttons">
              <Link to={`/product/${product.id}`}>
                <button>View Details</button>
              </Link>

              <button onClick={() => handleCart(product)}>Add To Cart</button>

              <button onClick={() => setSelectedProduct(product)}>
                Quick View
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <QuickView
          product={selectedProduct}
          close={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
};

export default FeaturedProducts;