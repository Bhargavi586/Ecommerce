import api from "./api";

// Get Wishlist Items
export const getWishlist = async (userId) => {
  try {
    const response = await api.get(
      `/wishlist?user_id=eq.${userId}&select=*,products(*)`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Add To Wishlist
export const addToWishlist = async (wishlistData) => {
  try {
    const response = await api.post("/wishlist", wishlistData);
    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

// Delete Wishlist Item
export const deleteWishlistItem = async (id) => {
  try {
    await api.delete(`/wishlist?id=eq.${id}`);
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
};