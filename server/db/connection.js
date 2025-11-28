const oracledb = require('oracledb');
require('dotenv').config();

const dbConfig = {
    user: process.env.DB_USER || 'your_username',
    password: process.env.DB_PASSWORD || 'your_password',
    connectString: process.env.DB_CONNECTION_STRING || 'localhost:1521/stu',
    poolMin: 2,
    poolMax: 10,
    poolIncrement: 1
};

let pool = null;

/**
 * Initialize the Oracle connection pool
 * @returns {Promise<boolean>} True if pool created successfully, false otherwise
 */
async function initializePool() {
    try {
        pool = await oracledb.createPool(dbConfig);
        console.log('Oracle connection pool created successfully');
        return true;
    } catch (err) {
        console.error('Error creating Oracle connection pool:', err);
        return false;
    }
}

/**
 * Get a connection from the pool
 * @returns {Promise<Object>} Oracle connection object
 */
async function getConnection() {
    try {
        if (!pool) {
            await initializePool();
        }
        return await pool.getConnection();
    } catch (err) {
        console.error('Error getting connection from pool:', err);
        throw err;
    }
}

/**
 * Execute a SQL query with bind variables (parameterized query)
 * @param {string} sql - SQL query string
 * @param {Object|Array} binds - Bind variables (prevents SQL injection)
 * @param {Object} options - Query options (autoCommit, etc.)
 * @returns {Promise<Object>} Query result
 */
async function execute(sql, binds = {}, options = {}) {
    let connection;
    try {
        connection = await getConnection();
        const result = await connection.execute(sql, binds, {
            outFormat: oracledb.OUT_FORMAT_OBJECT,
            autoCommit: options.autoCommit !== false
        });
        return result;
    } catch (err) {
        if (!(err.errorNum === 942 && sql.trim().toUpperCase().startsWith('DROP'))) {
            console.error('Error executing SQL:', err);
        }
        throw err;
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error('Error closing connection:', err);
            }
        }
    }
}

/**
 * Test the database connection
 * @returns {Promise<boolean>} True if connection successful, false otherwise
 */
async function testConnection() {
    try {
        const result = await execute('SELECT 1 FROM DUAL');
        return result.rows && result.rows.length > 0;
    } catch (err) {
        console.error('Connection test failed:', err);
        return false;
    }
}

/**
 * Close the connection pool
 * @returns {Promise<void>}
 */
async function closePool() {
    try {
        if (pool) {
            await pool.close();
            pool = null;
            console.log('Oracle connection pool closed');
        }
    } catch (err) {
        console.error('Error closing pool:', err);
        throw err;
    }
}

module.exports = {
    initializePool,
    getConnection,
    execute,
    testConnection,
    closePool
};

