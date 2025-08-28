import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services';
import { toast } from 'react-toastify';

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    offset: 0,
    limit: 10,
    hasMore: true
  });

  // Fetch products on component mount or when pagination changes
  useEffect(() => {
    fetchProducts();
  }, [pagination.offset, pagination.limit]);

  // Fetch products with pagination
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    
    const response = await productService.getAllProducts(pagination.offset, pagination.limit);
    
    if (response.success) {
      setProducts(response.data);
      setPagination(response.pagination);
    } else {
      setError(response.error);
      toast.error(`Failed to fetch products: ${response.error}`);
    }
    
    setLoading(false);
  };
  
  // Handle page navigation
  const handleNextPage = () => {
    if (pagination.hasMore) {
      setPagination(prev => ({
        ...prev,
        offset: prev.offset + prev.limit
      }));
    }
  };
  
  const handlePrevPage = () => {
    if (pagination.offset > 0) {
      setPagination(prev => ({
        ...prev,
        offset: Math.max(0, prev.offset - prev.limit)
      }));
    }
  };
  
  const handleChangeLimit = (e) => {
    const newLimit = Number(e.target.value);
    setPagination(prev => ({
      ...prev,
      limit: newLimit,
      offset: 0 // Reset to first page when changing limit
    }));
  };

  // Delete a product
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const response = await productService.deleteProduct(id);
      
      if (response.success) {
        toast.success('Product deleted successfully');
        // Remove the deleted product from state
        setProducts(products.filter(product => product.id !== id));
      } else {
        toast.error(`Failed to delete product: ${response.error}`);
      }
    }
  };

  if (loading) {
    return <div>Loading products...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="products-container">
      <h2>Products</h2>
      <div className="products-header">
        <button onClick={fetchProducts} className="refresh-btn">
          Refresh Products
        </button>
        <div className="pagination-controls">
          <select 
            value={pagination.limit} 
            onChange={handleChangeLimit}
            className="limit-select"
          >
            <option value="5">5 per page</option>
            <option value="10">10 per page</option>
            <option value="20">20 per page</option>
            <option value="50">50 per page</option>
          </select>
        </div>
      </div>
      
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <>
          <div className="products-grid">
            {[...products].reverse().map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                {product.images && product.images.length > 0 && (
                  <img src={product.images[0]} alt={product.title} />
                )}
              </div>
              <div className="product-details">
                <h3 
                  className="product-title" 
                  onClick={() => navigate(`/product/${product.id}`)} 
                  style={{ cursor: 'pointer' }}
                >
                  {product.title}
                </h3>
                <p className="product-price">${product.price}</p>
                <p 
                  className="product-description" 
                  onClick={() => navigate(`/product/${product.id}`)} 
                  style={{ cursor: 'pointer' }}
                >
                  {product.description.substring(0, 100)}...
                </p>
                <div className="product-actions">
                  <button 
                    onClick={() => navigate(`/product/${product.id}`)} 
                    className="view-btn"
                  >
                    View Details
                  </button>
                  <button onClick={() => handleDelete(product.id)} className="delete-btn">
                    Delete
                  </button>
                </div>
              </div>
            </div>
            ))}
          </div>
          <div className="pagination-buttons">
            <button 
              onClick={handlePrevPage} 
              disabled={pagination.offset === 0}
              className="pagination-btn"
            >
              Previous Page
            </button>
            <span className="pagination-info">
              Showing {pagination.offset + 1} - {pagination.offset + products.length}
            </span>
            <button 
              onClick={handleNextPage} 
              disabled={!pagination.hasMore}
              className="pagination-btn"
            >
              Next Page
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Products;