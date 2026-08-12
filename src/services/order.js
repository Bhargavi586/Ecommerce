import api from "./api";

// Add Order
export const addOrder = async (orderData) => {
  try {
    const response = await api.post("/orders", orderData);
    return response.data;
  } catch (error) {
    console.error("Order insert failed:", error.response?.data || error.message);
    return null;
  }
};

// Get Orders of a User
export const getOrders = async (userId) => {
  try {
    const response = await api.get(`/orders?user_id=eq.${userId}&select=*`);
    return response.data;
  } catch (error) {
    console.error("Get orders failed:", error.response?.data || error.message);
    return [];
  }
};