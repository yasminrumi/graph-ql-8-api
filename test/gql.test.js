// test/gql.test.js
import test from 'node:test';
import assert from 'node:assert';
import http from 'node:http';

const PORT = 4000;
const URL = `http://localhost:${PORT}/`;

// Helper: send GraphQL request
function gqlRequest(query, variables = {}, token) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ query, variables });

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    if (token) {
      options.headers['Authorization'] = token;
    }

    const req = http.request(URL, options, (res) => {
      let data = '';
      res.setEncoding('utf8');
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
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

test('basic math works', () => {
  assert.strictEqual(1 + 1, 2);
});

test('getAllData with token succeeds', async () => {
  const loginQuery = `
    mutation {
      login(username: "jk", password: "sala") {
        access_token
        token_type
      }
    }
  `;

  const loginRes = await gqlRequest(loginQuery);

  assert.ok(!loginRes.errors, `login failed: ${JSON.stringify(loginRes.errors)}`);
  assert.ok(loginRes.data && loginRes.data.login, 'login response missing');

  const token = `${loginRes.data.login.token_type} ${loginRes.data.login.access_token}`;

  const dataQuery = `
    query {
      getAllData {
        id
        forename
        surname
      }
    }
  `;

  const res = await gqlRequest(dataQuery, {}, token);

  assert.ok(!res.errors, `getAllData failed: ${JSON.stringify(res.errors)}`);
  assert.ok(Array.isArray(res.data.getAllData));
});
