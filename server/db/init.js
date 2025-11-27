const fs = require('fs');
const path = require('path');
const db = require('./connection');
const appService = require('../services/appService');

/**
 * Initialize the database by running DDL and sample data scripts
 */
async function initializeDatabase() {
    try {
        console.log('Initializing database...');
        
        // Initialize connection pool
        const poolInitialized = await db.initializePool();
        if (!poolInitialized) {
            console.error('Failed to initialize database connection pool');
            process.exit(1);
        }

        // Read DDL script
        const schemaPath = path.join(__dirname, 'schema.sql');
        console.log(`Reading schema from: ${schemaPath}`);
        const ddlScript = fs.readFileSync(schemaPath, 'utf8');

        // Read sample data script
        const dataPath = path.join(__dirname, '../../data/sample_data.sql');
        console.log(`Reading sample data from: ${dataPath}`);
        const insertScript = fs.readFileSync(dataPath, 'utf8');

        // Drop and create tables
        console.log('Creating tables...');
        const tablesCreated = await appService.initializeTables(ddlScript);
        if (!tablesCreated) {
            console.error('Failed to create tables');
            process.exit(1);
        }
        console.log('Tables created successfully');

        // Insert sample data
        console.log('Inserting sample data...');
        const dataInserted = await appService.insertSampleData(insertScript);
        if (!dataInserted) {
            console.error('Failed to insert sample data');
            process.exit(1);
        }
        console.log('Sample data inserted successfully');

        console.log('Database initialization completed successfully!');
        
        // Close connection pool
        await db.closePool();
        process.exit(0);
    } catch (err) {
        console.error('Error initializing database:', err);
        await db.closePool();
        process.exit(1);
    }
}

// Run initialization
initializeDatabase();

