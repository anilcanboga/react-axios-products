import { useState } from 'react';
import { productService } from '../services';
import { toast } from 'react-toastify';

const AddProduct = ({ onProductAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    categoryId: 1, // Default category
    images: ['https://placehold.co/600x400'], // Default image
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'price' ? Number(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const response = await productService.createProduct(formData);
    
    if (response.success) {
      toast.success('Product added successfully');
      // Reset form
      setFormData({
        title: '',
        price: '',
        description: '',
        categoryId: 1,
        images: ['https://placehold.co/600x400'],
      });
      // Notify parent component
      if (onProductAdded) {
        onProductAdded(response.data);
      }
    } else {
      toast.error(`Failed to add product: ${response.error}`);
    }
    
    setLoading(false);
  };

  return (
    <div className="add-product-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="price">Price</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            className='DescriptionTextArea'
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;