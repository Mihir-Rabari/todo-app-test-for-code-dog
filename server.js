const express = require('express');
const path = require('path');
const app = express();

// Sample todo data
let todos = [
  { id: 1, title: 'Learn Node', done: false },
  { id: 2, title: 'Write README', done: false }
];

// Middleware to serve static files from public directory
app.use(express.static('public'));

// API endpoint to get all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Serve index.html for the root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
