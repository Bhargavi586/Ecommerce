import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Package, ChevronDown, CheckCircle } from "lucide-react";
import { getOrders } from "../../services/order";

import "./Orders.css";

const Orders = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const [orders, setOrders] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [showBanner, setShowBanner] = useState(
    location.state?.justPlaced || false
  );

  useEffect(() => {
    if (user) {
      loadOrders();
    }
  }, []);

  const loadOrders = async () => {
    const data = await getOrders(user.id);
    // newest first
    const sorted = [...data].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
    setOrders(sorted);
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const formatOrderNumber = (order) => {
    // Turns created_at into a readable order code like ORD-1785331892421
    const ts = new Date(order.created_at).getTime();
    return `ORD-${ts}`;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!user) {
    return (
      <div className="empty-orders">
        <h2>Please Login First</h2>
      </div>
    );
  }

  return (
    <div className="orders">
      {showBanner && (
        <div className="success-banner">
          <CheckCircle size={22} />
          <div>
            <strong>Order placed successfully!</strong>
            <p>
              Order #{location.state?.orderId ? `ORD-${location.state.orderId}` : ""} has
              been confirmed.
            </p>
          </div>
          <button className="close-banner" onClick={() => setShowBanner(false)}>
            ✕
          </button>
        </div>
      )}

      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <Package size={60} color="#d6d0c8" />
          <h2>No orders yet</h2>
          <p>When you place an order, it'll appear here.</p>
          <button onClick={() => navigate("/products")}>Start Shopping</button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div
              className={`order-card ${expandedId === order.id ? "expanded" : ""}`}
              key={order.id}
            >
              <div
                className="order-row"
                onClick={() => toggleExpand(order.id)}
              >
                <div className="order-main">
                  <h3>{formatOrderNumber(order)}</h3>
                  <p className="order-date">{formatDate(order.created_at)}</p>
                </div>

                <div className="order-right">
                  <span className="status-pill status-confirmed">
  CONFIRMED
</span>
                  <span className="order-price">
                    ₹{Number(order.total_price).toLocaleString("en-IN")}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`chevron ${expandedId === order.id ? "rotated" : ""}`}
                  />
                </div>
              </div>

              {expandedId === order.id && (
                <div className="order-details">
                  <p>
                    <strong>Name:</strong> {order.name}
                  </p>
                  <p>
                    <strong>Phone:</strong> {order.phone}
                  </p>
                  <p>
                    <strong>Address:</strong> {order.address}, {order.city},{" "}
                    {order.state} - {order.pincode}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;