const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000; // A common port for backend APIs

// --- Middleware ---
// Enable CORS for all routes, allowing our React app to make requests
app.use(cors());
// (We don't need express.json() for this simple GET request)

// --- Mock Product Database ---
const products = [
  { id: 1, name: 'Wireless Mouse', price: 49.99 },
  { id: 2, name: 'Mechanical Keyboard', price: 129.99 },
  { id: 3, name: 'USB-C Hub', price: 34.50 },
  { id: 4, name: '4K Webcam', price: 89.99 },
  { id: 5, name: 'Noise-Cancelling Headphones', price: 199.00 }
];

// --- API Route ---
// This is the endpoint our React app will call
app.get('/api/products', (req, res) => {
  console.log('Request received for /api/products');
  // Send the list of products as a JSON response
  res.json(products);
});

// --- Start the Server ---
app.listen(PORT, () => {
  console.log(`Backend API server is running on http://localhost:${PORT}`);
});