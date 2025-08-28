import axiosInstance from '../utils/axiosInstance';

/**
 * Product service for handling product operations
 */
const productService = {
  /**
   * Get all products with pagination
   * @param {number} offset - Pagination offset
   * @param {number} limit - Number of products per page
   * @returns {Promise} - Promise with products data and pagination info
   */
  getAllProducts: async (offset = 0, limit = 10) => {
    try {
      const response = await axiosInstance.get(`/products?offset=${offset}&limit=${limit}`);
      return {
        success: true,
        data: response.data,
        pagination: {
          offset,
          limit,
          hasMore: response.data.length === limit
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch products',
      };
    }
  },

  /**
   * Get a single product by id
   * @param {number} id - Product id
   * @returns {Promise} - Promise with product data
   */
  getProductById: async (id) => {
    try {
      const response = await axiosInstance.get(`/products/${id}`);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to fetch product',
      };
    }
  },

  /**
   * Create a new product
   * @param {Object} productData - Product data
   * @returns {Promise} - Promise with created product data
   */
  createProduct: async (productData) => {
    try {
      const response = await axiosInstance.post('/products', productData);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to create product',
      };
    }
  },

  /**
   * Update a product
   * @param {number} id - Product id
   * @param {Object} productData - Product data to update
   * @returns {Promise} - Promise with updated product data
   */
  updateProduct: async (id, productData) => {
    try {
      const response = await axiosInstance.put(`/products/${id}`, productData);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to update product',
      };
    }
  },

  /**
   * Delete a product
   * @param {number} id - Product id
   * @returns {Promise} - Promise with delete status
   */
  deleteProduct: async (id) => {
    try {
      const response = await axiosInstance.delete(`/products/${id}`);
      return {
        success: true,
        data: response.data,
      };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Failed to delete product',
      };
    }
  },
};

export default productService;