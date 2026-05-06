// Fetch the base URL from Vite's environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/**
 * A generic wrapper for the Fetch API to handle common logic 
 * like error handling and JSON parsing.
 */
const apiFetch = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Fetch operation failed for ${endpoint}:`, error);
    throw error;
  }
};

export const productService = {
  getProductById: (id) => apiFetch(`/products/showproducts/${id}`),
  // You can easily add more endpoints here now, e.g.:
  // getAllProducts: () => apiFetch('/products/showproducts'),
};
