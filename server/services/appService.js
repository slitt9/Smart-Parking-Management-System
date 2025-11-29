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
    const trimmedSql = sql.trim();
    
    if (!trimmedSql || trimmedSql.length === 0) {
        return true;
    }
    
    if (trimmedSql.startsWith('--')) {
        return true;
    }
    
    try {
        console.log('Executing DML:', trimmedSql.substring(0, 100));
        console.log('Binds:', JSON.stringify(binds));
        const result = await db.execute(trimmedSql, binds, { autoCommit: true });
        console.log('Rows affected:', result.rowsAffected);
        return result.rowsAffected > 0;
    } catch (err) {
        console.error('Error executing DML query:', err);
        console.error('Error code:', err.errorNum);
        console.error('Error message:', err.message);
        console.error('SQL that failed:', trimmedSql);
        console.error('Binds that failed:', JSON.stringify(binds));
        throw err;
    }
}

/**
 * Execute DDL statements (CREATE, DROP, ALTER)
 * @param {string} sql - SQL DDL statement
 * @returns {Promise<boolean>} True if successful, false otherwise
 */
async function executeDDL(sql) {
    const trimmedSql = sql.trim();
    
    if (!trimmedSql || trimmedSql.length === 0) {
        return true;
    }
    
    if (trimmedSql.startsWith('--')) {
        return true;
    }
    
    try {
        await db.execute(trimmedSql, {}, { autoCommit: true });
        return true;
    } catch (err) {
        // Ignore errors for DROP statements (object doesn't exist)
        if (err.errorNum === 942 && trimmedSql.toUpperCase().startsWith('DROP')) {
            return true;
        }
        // Ignore errors for CREATE INDEX (index already exists)
        if (err.errorNum === 955 && trimmedSql.toUpperCase().startsWith('CREATE INDEX')) {
            console.log('Index already exists, skipping:', trimmedSql.substring(0, 50));
            return true;
        }
        console.error('Error executing DDL statement:', err);
        console.error('SQL that failed:', trimmedSql.substring(0, 100));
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
        let cleanedScript = ddlScript
            .replace(/--.*$/gm, '')
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .join('\n');
        
        const statements = [];
        let currentStatement = '';
        let inParentheses = 0;
        
        for (let i = 0; i < cleanedScript.length; i++) {
            const char = cleanedScript[i];
            
            if (char === '(') {
                inParentheses++;
                currentStatement += char;
            } else if (char === ')') {
                inParentheses--;
                currentStatement += char;
            } else if (char === ';' && inParentheses === 0) {
                currentStatement = currentStatement.trim();
                if (currentStatement.length > 0) {
                    statements.push(currentStatement);
                }
                currentStatement = '';
            } else {
                currentStatement += char;
            }
        }
        
        if (currentStatement.trim().length > 0) {
            statements.push(currentStatement.trim());
        }
        
        console.log(`Executing ${statements.length} DDL statements...`);
        
        for (let i = 0; i < statements.length; i++) {
            const statement = statements[i].trim();
            
            if (!statement || statement.length === 0) {
                continue;
            }
            
            try {
                await executeDDL(statement);
            } catch (err) {
                if (err.errorNum === 942 && statement.toUpperCase().startsWith('DROP')) {
                    continue;
                }
                throw err;
            }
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
        let cleanedScript = insertScript
            .replace(/--.*$/gm, '')
            .split('\n')
            .map(line => line.trim())
            .filter(line => line.length > 0)
            .join('\n');
        
        const statements = cleanedScript
            .split(';')
            .map(s => s.trim())
            .filter(s => {
                return s.length > 0 && 
                       !s.startsWith('--') && 
                       s.toUpperCase() !== 'COMMIT';
            });
        
        console.log(`Executing ${statements.length} INSERT statements...`);
        
        for (let i = 0; i < statements.length; i++) {
            const statement = statements[i].trim();
            
            if (!statement || statement.length === 0) {
                continue;
            }
            
            try {
                const success = await executeDML(statement);
                if (success) {
                    console.log(`✓ Statement ${i + 1}/${statements.length} executed successfully`);
                }
            } catch (err) {
                console.error(`✗ Error on statement ${i + 1}/${statements.length}:`);
                console.error(`SQL: ${statement.substring(0, 150)}`);
                console.error(`Full error:`, err.message);
                throw err;
            }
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

