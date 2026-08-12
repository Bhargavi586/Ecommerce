import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import {
  getCart,
  deleteCartItem,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../../services/cart";
import "./Cart.css";

const Cart = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    if (user) {
      loadCart();
    }
  }, []);

  const loadCart = async () => {
    const data = await getCart(user.id);
    setCartItems(data);
  };

  const removeItem = async (id) => {
    const success = await deleteCartItem(id);
    if (success) {
      loadCart();
    }
  };

  const increase = async (item) => {
    const success = await increaseQuantity(item.id, item.quantity);
    if (success) {
      loadCart();
    }
  };

  const decrease = async (item) => {
    const success = await decreaseQuantity(item.id, item.quantity);
    if (success) {
      loadCart();
    }
  };

  const handleClearCart = async () => {
    const success = await clearCart(user.id);
    if (success) {
      loadCart();
    }
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.products.price * item.quantity,
    0
  );

  if (!user) {
    return <h2 className="message">Please Login First</h2>;
  }

  return (
    <div className="cart">
      <h1>My Cart</h1>

      {cartItems.length === 0 ? (
  <div className="empty-cart">
    <ShoppingCart size={70} className="empty-cart-icon" />
    <h2>Your cart is empty</h2>
    <p>Looks like you haven't added anything yet.</p>
    <Link to="/shop">
      <button className="continue-btn">Continue Shopping</button>
    </Link>
  </div>
) : (
        <>
          <div className="cart-grid">
            {cartItems.map((item) => (
              <div className="cart-card" key={item.id}>
                <img src={item.products.image} alt={item.products.title} />
                <h3>{item.products.title}</h3>
                <p>Price : ₹{item.products.price}</p>

                <div className="quantity">
                  <button onClick={() => decrease(item)} disabled={item.quantity === 1}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increase(item)}>+</button>
                </div>

                <p>Item Total : ₹{item.products.price * item.quantity}</p>

                <button onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <h2 className="grand-total">Grand Total : ₹{totalPrice}</h2>

            <div>
              <button className="clear-btn" onClick={handleClearCart}>
                Clear Cart
              </button>

              <Link to="/checkout">
                <button>Proceed To Checkout</button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;