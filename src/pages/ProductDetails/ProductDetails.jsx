import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getSingleProduct, getRelatedProducts } from "../../services/product";
import { addToWishlist } from "../../services/wishlist";
import { addToCart, getCartItem, increaseQuantity } from "../../services/cart";
import Reviews from "../../components/Reviews/Reviews";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    const data = await getSingleProduct(id);
    setProduct(data);

    // Recently Viewed
    let viewed = JSON.parse(localStorage.getItem("recentProducts")) || [];
    viewed = viewed.filter((item) => item.id !== data.id);
    viewed.unshift(data);
    viewed = viewed.slice(0, 4);

    localStorage.setItem("recentProducts", JSON.stringify(viewed));
    setRecentProducts(viewed.filter((item) => item.id !== data.id));

    // Related Products
    const related = await getRelatedProducts(id);
    setRelatedProducts(related);
  };

  const handleCart = async () => {
    if (!user) {
      alert("Please Login First");
      return;
    }

    const existingItem = await getCartItem(user.id, product.id);

    if (existingItem.length > 0) {
      await increaseQuantity(existingItem[0].id, existingItem[0].quantity);
      alert("Cart Quantity Updated");
      return;
    }

    const cartData = {
      user_id: user.id,
      product_id: product.id,
      quantity: 1,
    };

    const response = await addToCart(cartData);
    alert(response ? "Added To Cart 🛒" : "Failed To Add Cart");
  };

  const handleWishlist = async () => {
    if (!user) {
      alert("Please Login First");
      return;
    }

    const wishlistData = {
      user_id: user.id,
      product_id: product.id,
    };

    const response = await addToWishlist(wishlistData);
    alert(response ? "Added To Wishlist ❤️" : "Failed To Add Wishlist");
  };

  if (!product) {
    return <h2 className="loading">Loading...</h2>;
  }

  return (
    <section className="product-details">
      {/* Product */}
      <div className="product-container">
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-info">
          <h1>{product.title}</h1>
          <h2>₹ {product.price}</h2>
          <p>{product.description}</p>

          <div className="buttons">
            <button className="cart-btn" onClick={handleCart}>
              Add To Cart
            </button>
            <button className="wish-btn" onClick={handleWishlist}>
              Add To Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="related-section">
        <h2>Related Products</h2>
        <div className="related-grid">
          {relatedProducts.map((item) => (
            <div className="related-card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>₹ {item.price}</p>
              <Link to={`/product/${item.id}`}>
                <button>View Details</button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <div className="related-section">
          <h2>Recently Viewed</h2>
          <div className="related-grid">
            {recentProducts.map((item) => (
              <div className="related-card" key={item.id}>
                <img src={item.image} alt={item.title} />
                <h3>{item.title}</h3>
                <p>₹ {item.price}</p>
                <Link to={`/product/${item.id}`}>
                  <button>View Details</button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews */}
      <Reviews productId={product.id} />
    </section>
  );
};

export default ProductDetails;