# gql.test.js ফাইল মুছে নতুন test ফাইল তৈরি করুন
rm test/gql.test.js
mkdir -p tests

echo "import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const URL = 'http://localhost:4000/graphql';

async function gqlRequest(query, variables = {}, token = null) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ query, variables });
    
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = \`Bearer \${token}\`;
    }

    const req = http.request(URL, options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve(result);
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

test('GraphQL API Tests', async (t) => {
  let authToken = null;

  // Test 1: Login
  await t.test('should login successfully', async () => {
    const mutation = \`
      mutation Login(\$username: String!, \$password: String!) {
        login(username: \$username, password: \$password) {
          access_token
          username
        }
      }
    \`;

    const variables = {
      username: 'jk',
      password: 'sala'
    };

    const result = await gqlRequest(mutation, variables);
    
    assert.ok(result.data);
    assert.ok(result.data.login);
    assert.ok(result.data.login.access_token);
    assert.strictEqual(result.data.login.username, 'jk');
    
    authToken = result.data.login.access_token;
    console.log('✓ Login test passed');
  });

  // Test 2: Get all data (requires auth)
  await t.test('should get all data with authentication', async () => {
    const query = \`
      query {
        getAllData {
          id
          forename
          surname
        }
      }
    \`;

    const result = await gqlRequest(query, {}, authToken);
    
    assert.ok(result.data);
    assert.ok(Array.isArray(result.data.getAllData));
    assert.ok(result.data.getAllData.length > 0);
    console.log('✓ Get all data test passed');
  });

  // Test 3: Get data by ID
  await t.test('should get data by ID', async () => {
    const query = \`
      query GetDataById(\$id: ID!) {
        getDataById(id: \$id) {
          id
          forename
          surname
        }
      }
    \`;

    const variables = { id: 1 };
    const result = await gqlRequest(query, variables);
    
    assert.ok(result.data);
    assert.ok(result.data.getDataById);
    assert.strictEqual(result.data.getDataById.id, 1);
    console.log('✓ Get data by ID test passed');
  });

  // Test 4: Add new data
  await t.test('should add new data', async () => {
    const mutation = \`
      mutation AddData(\$id: ID!, \$forename: String!, \$surname: String!) {
        addData(id: \$id, forename: \$forename, surname: \$surname) {
          id
          forename
          surname
        }
      }
    \`;

    const variables = {
      id: 100,
      forename: 'Test',
      surname: 'User'
    };

    const result = await gqlRequest(mutation, variables);
    
    assert.ok(result.data);
    assert.ok(result.data.addData);
    assert.strictEqual(result.data.addData.forename, 'Test');
    console.log('✓ Add data test passed');
  });

  // Test 5: Unauthorized access
  await t.test('should reject unauthorized access', async () => {
    const query = \`
      query {
        getAllData {
          id
        }
      }
    \`;

    const result = await gqlRequest(query, {});
    
    assert.ok(result.errors);
    assert.ok(result.errors[0].message.includes('Unauthorized'));
    console.log('✓ Unauthorized test passed');
  });

  console.log('\\n✅ All tests completed successfully!');
});" > tests/graphql.test.js