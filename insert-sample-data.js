const fs = require('fs');
const path = require('path');
const axios = require('axios');

async function insertSampleData() {
    try {
        // Read the sample data file
        const dataPath = path.join(__dirname, 'data/sample_data.sql');
        console.log(`Reading sample data from: ${dataPath}`);
        const insertScript = fs.readFileSync(dataPath, 'utf8');

        // Send to API
        console.log('Sending data to API...');
        const response = await axios.post('http://localhost:3000/api/insert-sample-data', {
            insertScript: insertScript
        });

        if (response.data.success) {
            console.log(' Sample data inserted successfully!');
        } else {
            console.error(' Failed to insert sample data:', response.data.message);
        }
    } catch (error) {
        if (error.response) {
            console.error(' Error from server:', error.response.data.message || error.response.data.error);
        } else if (error.request) {
            console.error(' No response from server. Make sure the backend is running on port 3000');
        } else {
            console.error(' Error:', error.message);
        }
        process.exit(1);
    }
}

// Check if axios is available, if not, provide instructions
try {
    require.resolve('axios');
    insertSampleData();
} catch (e) {
    console.log('Note: axios is not installed. Installing it now...');
    console.log('Please run: npm install axios');
    console.log('Or use the API endpoint directly with curl or Postman.');
    process.exit(1);
}
