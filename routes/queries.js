const express = require('express');
const appService = require('../services/appService');

const router = express.Router();

// ----------------------------------------------------------
// Database Connection Endpoint
// ----------------------------------------------------------

router.get('/check-db-connection', async (req, res) => {
    try {
        const isConnect = await appService.testOracleConnection();
        if (isConnect) {
            res.json({ success: true, message: 'connected' });
        } else {
            res.status(500).json({ success: false, message: 'unable to connect' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Connection error', error: err.message });
    }
});

// ----------------------------------------------------------
// Database Initialization Endpoints
// ----------------------------------------------------------

router.post('/initiate-tables', async (req, res) => {
    try {
        const { ddlScript } = req.body;
        if (!ddlScript) {
            return res.status(400).json({ success: false, message: 'DDL script is required' });
        }
        
        const result = await appService.initializeTables(ddlScript);
        if (result) {
            res.json({ success: true });
        } else {
            res.status(500).json({ success: false, message: 'Failed to initialize tables' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error initializing tables', error: err.message });
    }
});

router.post('/insert-sample-data', async (req, res) => {
    try {
        const { insertScript } = req.body;
        if (!insertScript) {
            return res.status(400).json({ success: false, message: 'Insert script is required' });
        }
        
        const result = await appService.insertSampleData(insertScript);
        if (result) {
            res.json({ success: true });
        } else {
            res.status(500).json({ success: false, message: 'Failed to insert sample data' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error inserting sample data', error: err.message });
    }
});

// ----------------------------------------------------------
// Query Endpoints (to be implemented)
// ----------------------------------------------------------

// INSERT Query
router.post('/insert', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const result = await appService.executeDML(sql, binds || {});
        if (result) {
            res.json({ success: true });
        } else {
            res.status(500).json({ success: false, message: 'Insert failed' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing insert', error: err.message });
    }
});

// UPDATE Query
router.post('/update', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const result = await appService.executeDML(sql, binds || {});
        if (result) {
            res.json({ success: true });
        } else {
            res.status(500).json({ success: false, message: 'Update failed' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing update', error: err.message });
    }
});

// DELETE Query
router.post('/delete', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const result = await appService.executeDML(sql, binds || {});
        if (result) {
            res.json({ success: true });
        } else {
            res.status(500).json({ success: false, message: 'Delete failed' });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing delete', error: err.message });
    }
});

// SELECT Query (Selection/Projection)
router.post('/select', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const data = await appService.executeSelect(sql, binds || {});
        res.json({ success: true, data: data });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing select', error: err.message });
    }
});

// JOIN Query
router.post('/join', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const data = await appService.executeSelect(sql, binds || {});
        res.json({ success: true, data: data });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing join', error: err.message });
    }
});

// Aggregation Query 1
router.post('/aggregation1', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const data = await appService.executeSelect(sql, binds || {});
        res.json({ success: true, data: data });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing aggregation', error: err.message });
    }
});

// Aggregation Query 2
router.post('/aggregation2', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const data = await appService.executeSelect(sql, binds || {});
        res.json({ success: true, data: data });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing aggregation', error: err.message });
    }
});

// Nested Aggregation Query
router.post('/nested-aggregation', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const data = await appService.executeSelect(sql, binds || {});
        res.json({ success: true, data: data });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing nested aggregation', error: err.message });
    }
});

// Division Query
router.post('/division', async (req, res) => {
    try {
        const { sql, binds } = req.body;
        if (!sql) {
            return res.status(400).json({ success: false, message: 'SQL query is required' });
        }
        
        const data = await appService.executeSelect(sql, binds || {});
        res.json({ success: true, data: data });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error executing division query', error: err.message });
    }
});

module.exports = router;

