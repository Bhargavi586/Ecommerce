import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HeartCrack } from "lucide-react";
import { getWishlist, deleteWishlistItem } from "../../services/wishlist";
import "./Wishlist.css";

const Wishlist = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    if (user) {
      loadWishlist();
    }
  }, []);

  const loadWishlist = async () => {
    const data = await getWishlist(user.id);
    setWishlistItems(data);
  };

  const removeItem = async (id) => {
    const success = await deleteWishlistItem(id);
    if (success) {
      loadWishlist();
    }
  };

  if (!user) {
    return (
      <div className="empty-wishlist">
        <h2>Please Login First</h2>
      </div>
    );
  }

  return (
    <div className="wishlist">
      <h1>My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <HeartCrack size={60} color="#d8d0c7" strokeWidth={1.5} />

          <h2>Your wishlist is empty</h2>

          <p>Save items you love by tapping the heart icon.</p>

          <button onClick={() => navigate("/products")}>
            Browse Products
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div className="wishlist-card" key={item.id}>
              <Link to={`/product/${item.products.id}`}>
                <img
                  src={item.products.image}
                  alt={item.products.title}
                />
                <h3>{item.products.title}</h3>
              </Link>

              <p>₹{item.products.price}</p>

              <button onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;