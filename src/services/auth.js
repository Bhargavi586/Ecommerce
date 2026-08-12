import api from "./api";

// Register a new user
export const registerUser = async (userData) => {
  try {
    const response = await api.post("/register", userData);
    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};

// Check if email already exists
export const checkEmailExists = async (email) => {
  try {
    const response = await api.get(`/register?email=eq.${email}&select=id`);
    return response.data.length > 0;
  } catch (error) {
    console.log(error);
    return false;
  }
};

// Login User
export const loginUser = async (email, password) => {
  try {
    const response = await api.get(
      `/register?email=eq.${email}&password=eq.${password}`
    );
    return response.data;
  } catch (error) {
    console.log(error);
    return null;
  }
};