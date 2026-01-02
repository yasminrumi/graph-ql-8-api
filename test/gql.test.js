const URL = 'http://localhost:4000/graphql';

// Helper to send GraphQL request
function gqlRequest(query, variables = {}, token) {
    return new Promise((resolve, reject) => {
        const body = JSON.stringify({
            query, 
            variables 
        });

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body),
            },
        };

        if (token) {
            options.headers['Authorization'] = ⁠ Bearer ${token} ⁠;
        }

        const req = http.request(URL, options, (res) => {
            let data = "";
            res.setEncoding('utf8');
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (err) {
                    reject(err);
                }
            });
        });

        req.on('error', (err) => {
            reject(err);
        });

        req.write(body);
        req.end();
    });
}