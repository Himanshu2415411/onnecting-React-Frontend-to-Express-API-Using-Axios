import { useState, useEffect } from 'react';
import axios from 'axios'; // Import Axios
import './App.css';

// This is the URL of our Express backend
const API_URL = 'http://localhost:5000/api/products';

function App() {
  // --- State Variables ---
  // To store the list of products
  const [products, setProducts] = useState([]);
  // To know when the data is being fetched
  const [loading, setLoading] = useState(true);
  // To store any potential error messages
  const [error, setError] = useState(null);

  // --- useEffect Hook ---
  // This hook runs once when the component "mounts" (is first added to the page)
  useEffect(() => {
    // We define an async function inside to fetch the data
    const fetchProducts = async () => {
      try {
        setLoading(true); // Start loading
        
        // Use Axios to make a GET request to our API
        const response = await axios.get(API_URL);
        
        // On success, store the data in state
        setProducts(response.data);
        setError(null); // Clear any previous errors
      } catch (err) {
        // On failure, store the error message
        setError('Failed to fetch products. Is the server running?');
        setProducts([]); // Clear any old data
        console.error('Error fetching data:', err);
      } finally {
        // This runs whether it succeeded or failed
        setLoading(false); // Stop loading
      }
    };

    fetchProducts(); // Call the function
  }, []); // The empty array [] means this effect runs only once

  // --- Render Logic ---
  // Show a loading message
  if (loading) {
    return (
      <div className="app">
        <header>
          <h1>Our E-Store</h1>
        </header>
        <div className="loading-message">Loading products...</div>
      </div>
    );
  }

  // Show an error message
  if (error) {
    return (
      <div className="app">
        <header>
          <h1>Our E-Store</h1>
        </header>
        <div className="error-message">{error}</div>
      </div>
    );
  }

  // Show the products if loading is done and there's no error
  return (
    <div className="app">
      <header>
        <h1>Our E-Store</h1>
        <p>Products successfully fetched from the Express API!</p>
      </header>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <h2 className="product-name">{product.name}</h2>
            <p className="product-price">${product.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;