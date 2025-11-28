const db = require('../db/connection');

/**
 * Test Oracle database connection
 * @returns {Promise<boolean>} True if connected, false otherwise
 */
async function testOracleConnection() {
    try {
        return await db.testConnection();
    } catch (err) {
        console.error('Error testing Oracle connection:', err);
        return false;
    }
}

/**
 * Execute a SELECT query and return results
 * @param {string} sql - SQL SELECT query
 * @param {Object|Array} binds - Bind variables
 * @returns {Promise<Array>} Array of result rows
 */
async function executeSelect(sql, binds = {}) {
    try {
        const result = await db.execute(sql, binds, { autoCommit: false });
        return result.rows || [];
    } catch (err) {
        console.error('Error executing SELECT query:', err);
        throw err;
    }
}

/**
 * Execute an INSERT, UPDATE, or DELETE query
 * @param {string} sql - SQL DML query
 * @param {Object|Array} binds - Bind variables
 * @returns {Promise<boolean>} True if successful, false otherwise
 */
async function executeDML(sql, binds = {}) {
    try {
        const result = await db.execute(sql, binds, { autoCommit: true });
        return result.rowsAffected > 0;
    } catch (err) {
        console.error('Error executing DML query:', err);
        throw err;
    }
}

/**
 * Execute DDL statements (CREATE, DROP, ALTER)
 * @param {string} sql - SQL DDL statement
 * @returns {Promise<boolean>} True if successful, false otherwise
 */
async function executeDDL(sql) {
    try {
        await db.execute(sql, {}, { autoCommit: true });
        return true;
    } catch (err) {
        console.error('Error executing DDL statement:', err);
        throw err;
    }
}

/**
 * Initialize database tables (run DDL script)
 * @param {string} ddlScript - SQL DDL script content
 * @returns {Promise<boolean>} True if successful, false otherwise
 */
async function initializeTables(ddlScript) {
    try {
        // Split script by semicolons and execute each statement
        const statements = ddlScript
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0 && !s.startsWith('--'));
        
        for (const statement of statements) {
            await executeDDL(statement);
        }
        return true;
    } catch (err) {
        console.error('Error initializing tables:', err);
        return false;
    }
}

/**
 * Insert sample data (run INSERT script)
 * @param {string} insertScript - SQL INSERT script content
 * @returns {Promise<boolean>} True if successful, false otherwise
 */
async function insertSampleData(insertScript) {
    try {
        // Split script by semicolons and execute each statement
        const statements = insertScript
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0 && !s.startsWith('--'));
        
        for (const statement of statements) {
            await executeDML(statement);
        }
        return true;
    } catch (err) {
        console.error('Error inserting sample data:', err);
        return false;
    }
}

module.exports = {
    testOracleConnection,
    executeSelect,
    executeDML,
    executeDDL,
    initializeTables,
    insertSampleData
};

