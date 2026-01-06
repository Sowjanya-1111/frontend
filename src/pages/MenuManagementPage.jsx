// frontend/src/pages/MenuManagementPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './MenuManagementPage.css';

function MenuManagementPage() {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Use a dedicated error state
  const [successMessage, setSuccessMessage] = useState(null); // Use a dedicated success state
  const { auth } = useAuth();

  // Form states for new items
  const [newCategory, setNewCategory] = useState('');
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    category_id: '',
    is_available: true,
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  // Create an axios instance with default headers for authenticated requests
  const apiClient = axios.create({
    baseURL: 'http://localhost:5000/api/admin',
    headers: {
      Authorization: `Bearer ${auth.token}`,
    },
  });

  // Function to fetch all data
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [categoriesRes, itemsRes] = await Promise.all([
        apiClient.get('/categories'),
        apiClient.get('/menu-items'),
      ]);
      console.log('Fetched Categories:', categoriesRes.data);
      console.log('Fetched Menu Items:', itemsRes.data);
      setCategories(categoriesRes.data);
      setMenuItems(itemsRes.data);
    } catch (err) {
      console.error('Error fetching menu data:', err);
      setError('Failed to load menu data. Please check the console for more details.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    if (auth.token) { // Only fetch if token exists
      fetchData();
    }
  }, [auth.token]);

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Handlers for Categories ---
  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/categories', { name: newCategory });
      setNewCategory('');
      setSuccessMessage('Category added successfully!');
      fetchData(); // Refetch all data
    } catch (err) {
      console.error('Error adding category:', err);
      setError('Failed to add category.');
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (window.confirm('Are you sure? Items in this category will become uncategorized.')) {
      try {
        await apiClient.delete(`/categories/${categoryId}`);
        setSuccessMessage('Category deleted!');
        fetchData(); // Refetch all data
      } catch (err) {
        console.error('Error deleting category:', err);
        setError('Failed to delete category.');
      }
    }
  };

  // --- Handlers for Menu Items ---
  const handleAddItem = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    try {
      const formData = new FormData();
      formData.append('name', newItem.name);
      formData.append('description', newItem.description);
      formData.append('price', newItem.price);
      formData.append('category_id', newItem.category_id);
      formData.append('is_available', newItem.is_available);
      if (selectedImage) {
        formData.append('image', selectedImage);
      }

      // We need to override the header for this specific request
      await apiClient.post('/menu-items', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Reset form
      setNewItem({ name: '', description: '', price: '', category_id: '', is_available: true });
      setSelectedImage(null);
      setImagePreview('');
      setSuccessMessage('Menu item added successfully!');
      
      // Refetch all data to get the updated list
      fetchData();

    } catch (err) {
      console.error('Error adding item:', err);
      setError('Failed to add menu item. Please check the console for details.');
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await apiClient.delete(`/menu-items/${itemId}`);
        setSuccessMessage('Menu item deleted!');
        fetchData(); // Refetch all data
      } catch (err) {
        console.error('Error deleting item:', err);
        setError('Failed to delete menu item.');
      }
    }
  };

  if (loading) return <div>Loading menu data...</div>;

  return (
    <div className="menu-management">
      <h1>Menu Management</h1>
      
      {error && <div className="feedback-message error">{error}</div>}
      {successMessage && <div className="feedback-message success">{successMessage}</div>}

      {/* Category Management Section */}
      <div className="section">
        <h2>Categories</h2>
        <form onSubmit={handleAddCategory} className="form-inline">
          <input
            type="text"
            placeholder="New Category Name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            required
          />
          <button type="submit">Add Category</button>
        </form>
        <ul className="category-list">
          {categories.map(cat => (
            <li key={cat.category_id}>
              {cat.name}
              <button onClick={() => handleDeleteCategory(cat.category_id)} className="delete-btn-small">X</button>
            </li>
          ))}
        </ul>
      </div>

      {/* Menu Item Management Section */}
      <div className="section">
        <h2>Menu Items</h2>
        <form onSubmit={handleAddItem} className="form-card">
          <h3>Add New Item</h3>
          <input
            type="text"
            placeholder="Item Name"
            value={newItem.name}
            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={newItem.description}
            onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
          ></textarea>
          <input
            type="number"
            placeholder="Price"
            value={newItem.price}
            onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
            required
          />
          <select
            value={newItem.category_id}
            onChange={(e) => setNewItem({ ...newItem, category_id: e.target.value })}
            required
          >
            <option value="">Select Category</option>
            {categories.map(cat => (
              <option key={cat.category_id} value={cat.category_id}>{cat.name}</option>
            ))}
          </select>
          <label>
            <input
              type="checkbox"
              checked={newItem.is_available}
              onChange={(e) => setNewItem({ ...newItem, is_available: e.target.checked })}
            /> Available
          </label>
          <div className="image-upload-container">
            <label>Item Image:</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
              </div>
            )}
          </div>
          <button type="submit">Add Item</button>
        </form>

        <table className="items-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map(item => (
              <tr key={item.item_id}>
                <td>
                  {item.image_url ? (
                    <img src={`http://localhost:5000${item.image_url}`} alt={item.name} className="item-image" />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </td>
                <td>{item.name}</td>
                <td>{item.category_name}</td>
                <td>${parseFloat(item.price).toFixed(2)}</td>
                <td>{item.is_available ? 'Yes' : 'No'}</td>
                <td>
                  <button onClick={() => handleDeleteItem(item.item_id)} className="delete-btn-small">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MenuManagementPage;