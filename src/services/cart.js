import api from "./api";

// Get Cart Items
export const getCart = async (userId) => {
  try {
    const response = await api.get(
      `/cart?user_id=eq.${userId}&select=*,products(*)`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Get Single Cart Item (check if product already in cart)
export const getCartItem = async (userId, productId) => {
  try {
    const response = await api.get(
      `/cart?user_id=eq.${userId}&product_id=eq.${productId}`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Add to Cart
export const addToCart = async (cartData) => {
  try {
    const response = await api.post("/cart", cartData);
    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

// Delete Single Cart Item
export const deleteCartItem = async (id) => {
  try {
    await api.delete(`/cart?id=eq.${id}`);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};

// Increase Quantity
export const increaseQuantity = async (id, currentQty) => {
  try {
    await api.patch(`/cart?id=eq.${id}`, {
      quantity: currentQty + 1,
    });
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};

// Decrease Quantity
export const decreaseQuantity = async (id, currentQty) => {
  try {
    if (currentQty <= 1) return false;

    await api.patch(`/cart?id=eq.${id}`, {
      quantity: currentQty - 1,
    });
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};

// Clear Entire Cart
export const clearCart = async (userId) => {
  try {
    await api.delete(`/cart?user_id=eq.${userId}`);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};