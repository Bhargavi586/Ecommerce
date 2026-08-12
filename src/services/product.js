import api from "./api";

// Get All Products
export const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Alias — some components import this name instead of getProducts
export const getAllProducts = getProducts;

// Get Single Product By ID
export const getSingleProduct = async (id) => {
  try {
    const response = await api.get(`/products?id=eq.${id}`);
    return response.data[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};

// Get Related Products (same category, excluding current product)
export const getRelatedProducts = async (id) => {
  try {
    const current = await getSingleProduct(id);

    if (!current) return [];

    const response = await api.get(
      `/products?category=eq.${current.category}&id=neq.${id}&limit=4`
    );

    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Get Products By Category
export const getProductsByCategory = async (category) => {
  try {
    const response = await api.get(`/products?category=eq.${category}`);
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Search Products By Title
export const searchProducts = async (query) => {
  try {
    const response = await api.get(`/products?title=ilike.*${query}*`);
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Get Best Sellers
export const getBestSellers = async () => {
  try {
    const response = await api.get(`/products?bestseller=eq.true`);
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

// Get Latest Products (newest first — requires created_at column)
export const getLatestProducts = async () => {
  try {
    const response = await api.get(`/products?order=created_at.desc&limit=8`);
    return response.data;
  } catch (error) {
    console.log(error);
    return [];
  }
};