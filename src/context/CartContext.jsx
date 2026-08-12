import { createContext, useState, useEffect } from "react";
import {
  getCart,
  addToCart as apiAddToCart,
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart as apiClearCart,
} from "../services/cart";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user) {
      loadCart();
    }
  }, []);

  const loadCart = async () => {
    const data = await getCart(user.id);
    setCart(data || []);
  };

  const addToCart = async (product, quantity = 1) => {
    if (!user) return;

    const exists = cart.find((item) => item.product_id === product.id);

    if (exists) {
      await increaseQty(exists);
      loadCart();
      return;
    }

    const newItem = await apiAddToCart({
      user_id: user.id,
      product_id: product.id,
      quantity,
    });

    if (newItem) {
      loadCart();
    }
  };

  const increaseQuantity = async (item) => {
    await increaseQty(item);
    loadCart();
  };

  const decreaseQuantity = async (item) => {
    if (item.quantity <= 1) {
      await removeFromCart(item.id);
    } else {
      await decreaseQty(item);
    }
    loadCart();
  };

  const removeItem = async (id) => {
    await removeFromCart(id);
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = async () => {
    if (!user) return;
    await apiClearCart(user.id);
    setCart([]);
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.products?.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        loadCart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;