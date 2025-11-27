const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./db/connection');
const queriesRouter = require('./routes/queries');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from client directory
app.use(express.static(path.join(__dirname, '../client')));

// API routes
app.use('/api', queriesRouter);

// Root route - serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/index.html'));
});

// Initialize database connection pool on startup
async function startServer() {
    try {
        // Initialize Oracle connection pool
        const poolInitialized = await db.initializePool();
        if (!poolInitialized) {
            console.error('Failed to initialize database connection pool');
            process.exit(1);
        }

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
            console.log('Press Ctrl+C to stop the server');
        });
    } catch (err) {
        console.error('Error starting server:', err);
        process.exit(1);
    }
}

// Graceful shutdown
process.on('SIGINT', async () => {
    console.log('\nShutting down server...');
    try {
        await db.closePool();
        process.exit(0);
    } catch (err) {
        console.error('Error during shutdown:', err);
        process.exit(1);
    }
});

// Start the server
startServer();

module.exports = app;

