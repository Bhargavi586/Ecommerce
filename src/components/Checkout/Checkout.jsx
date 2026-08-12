import { useEffect, useState } from "react";
import { getCart, clearCart } from "../../services/cart";
import { addOrder } from "../../services/order";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [cartItems, setCartItems] = useState([]);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  useEffect(() => {
    if (user) {
      loadCart();
    }
  }, []);

  const loadCart = async () => {
    const data = await getCart(user.id);
    setCartItems(data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.products.price * item.quantity,
    0
  );

  const discountAmount = (totalPrice * discount) / 100;

  const grandTotal = totalPrice - discountAmount;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "SAVE10") {
      setDiscount(10);
      alert("10% Discount Applied");
    } else if (coupon.toUpperCase() === "WELCOME20") {
      setDiscount(20);
      alert("20% Discount Applied");
    } else {
      setDiscount(0);
      alert("Invalid Coupon");
    }
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to place an order.");
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!grandTotal || isNaN(grandTotal)) {
      alert("Something went wrong calculating your total. Please refresh and try again.");
      return;
    }

    const orderData = {
  user_id: user.id,
  name: formData.name,
  phone: formData.phone,
  address: formData.address,
  city: formData.city,
  state: "AP",
  pincode: String(formData.pincode),
  total_price: grandTotal,
  status: "confirmed", // <-- Change this line
};

    const response = await addOrder(orderData);
    if (response) {
  await clearCart(user.id);
  const newOrderId = Array.isArray(response) ? response[0]?.id : response?.id;
  navigate("/orders", { state: { justPlaced: true, orderId: newOrderId } });
}
    else {
      alert("Failed to place order. Check console for details.");
    }
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <form onSubmit={placeOrder}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="pincode"
            placeholder="Pincode"
            value={formData.pincode}
            onChange={handleChange}
            required
          />

          <button type="submit">Place Order</button>
        </form>

        <div className="order-summary">
          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div key={item.id} className="summary-item">
              <p>{item.products.title}</p>
              <p>
                ₹{item.products.price} × {item.quantity}
              </p>
            </div>
          ))}

          <hr />

          <div className="coupon-box">
            <h3>Apply Coupon</h3>

            <input
              type="text"
              placeholder="Enter Coupon Code"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />

            <button type="button" onClick={applyCoupon}>
              Apply Coupon
            </button>
          </div>

          <hr />

          <p>Subtotal : ₹{totalPrice}</p>
          <p>Discount : {discount}%</p>
          <p>Discount Amount : ₹{discountAmount}</p>
          <h2 className="grand-total">Grand Total : ₹{grandTotal}</h2>
        </div>
      </div>
    </div>
  );
};

export default Checkout;