import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productService } from '../services';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProductDetail();
  }, [id]);

  const fetchProductDetail = async () => {
    setLoading(true);
    setError(null);
    
    const response = await productService.getProductById(id);
    
    if (response.success) {
      setProduct(response.data);
    } else {
      setError(response.error);
      toast.error(`Failed to fetch product details: ${response.error}`);
    }
    
    setLoading(false);
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return <div className="loading">Loading product details...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <div>Error: {error}</div>
        <button onClick={handleGoBack} className="back-btn">Go Back</button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="not-found-container">
        <div>Product not found</div>
        <button onClick={handleGoBack} className="back-btn">Go Back</button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <button onClick={handleGoBack} className="back-btn">Go Back</button>
      
      <div className="product-detail-content">
        <div className="product-detail-images">
          {product.images && product.images.length > 0 ? (
            <img src={product.images[0]} alt={product.title} className="product-detail-image" />
          ) : (
            <div className="no-image">No image available</div>
          )}
        </div>
        
        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.title}</h1>
          <p className="product-detail-price">${product.price}</p>
          <div className="product-detail-category">
            <span>Category:</span> {product.category?.name || 'Uncategorized'}
          </div>
          <div className="product-detail-description">
            <h3>Description:</h3>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;