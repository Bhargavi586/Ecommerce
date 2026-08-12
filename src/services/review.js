import api from "./api";

// Get Reviews for a Product
export const getReviews = async (productId) => {
  try {
    const response = await api.get(`/reviews?product_id=eq.${productId}`);
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Add a Review
export const addReview = async (reviewData) => {
  try {
    const response = await api.post("/reviews", reviewData);
    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};