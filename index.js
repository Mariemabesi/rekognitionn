// Import express framework
const express = require('express');

// Create Express application
const app = express();

// Define port
const PORT = 3000;

// Default route
app.get('/', (req, res) => {
    res.send('Hello World');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
