const express = require('express');
const app = express();
const PORT = 4000;

// Middleware to parse JSON bodies
app.use(express.json());

// --- 1. Custom Logging Middleware ---
// This middleware runs on every request and logs the method and URL
app.use((req, res, next) => {
    console.log(`${req.method} request made to ${req.url}`);
    next(); // Pass control to the next route handler
});


// --- 2. Products Routes ---

// GET /products
app.get('/products', (req, res) => {
    res.send("Here is the list of all products.");
});

// POST /products
app.post('/products', (req, res) => {
    res.send("A new product has been added.");
});


// --- 3. Categories Routes ---

// GET /categories
app.get('/categories', (req, res) => {
    res.send("Here is the list of all categories.");
});

// POST /categories
app.post('/categories', (req, res) => {
    res.send("A new category has been created.");
});


// --- 4. Wildcard Route (404 Handler for Express v5) ---
app.use((req, res) => {
    res.status(404).send('<h1>404 - Page Not Found</h1>');
});


// --- Start Server ---
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});