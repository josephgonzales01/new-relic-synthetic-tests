var assert = require('assert');

// ----------------------------------------------------
// 1. Configuration (EDIT THESE)
// ----------------------------------------------------
// The URL you are calling
const TARGET_URL = 'https://mr-connection-txwq5f1k0kp.messaging.solace.cloud:943/SEMP/v2/monitor/msgVpns/eb-solace-erp-prod-awsapsy/queues/digital-productionordernotification-updated-v1-s4hana'; 



// Authorization header value using the secure credential
// The format is "Basic " + [Base64_Encoded_Credentials]
const AUTH_HEADER_VALUE = 'Basic ' + $secure[EB_SOLACE_ERP_PROD_AWSAPSYD_AUTH];

// Define the request options
const OPTIONS = {
    // Define the custom headers here
    headers: {
        'Authorization': AUTH_HEADER_VALUE,
        'Accept': 'application/json' // Assuming the API returns JSON
    },
    timeout: 15000 // 15 seconds timeout
};

console.log(`Sending GET request to: ${TARGET_URL}`);

// Make the GET request
$http.get(TARGET_URL, OPTIONS, function (error, response, body) {
    
    if (error) {
        console.error('Request failed with network error:', error.message);
        throw new Error(`API Request Failed: ${error.message}`);
    }

    // Assert that the HTTP status code is 200 (Success)
    console.log(`Received status code: ${response.statusCode}`);
    assert.equal(response.statusCode, 200, 'Expected a 200 OK response.');

    // Optional: Assert on data within the response body
    try {
        const jsonBody = JSON.parse(body);
        console.log('Response body parsed successfully.');
        
        // Example: Assert a specific field exists or has a value
        // assert.ok(jsonBody.status === 'OK', 'API status field is not OK.');

    } catch (e) {
        // Handle cases where the response is not valid JSON
        console.error('Failed to parse response body as JSON:', e.message);
        // throw new Error('Invalid JSON response received.');
    }
    
    console.log('API call and validation successful.');
});

