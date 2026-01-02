# README.md 
rm README.md
echo "# GraphQL API Documentation

## API Endpoint
- **URL:** \`http://localhost:4000/graphql\`
- **Method:** POST

## Available Queries

### 1. Get All Data
\`\`\`graphql
query {
  getAllData {
    id
    forename
    surname
  }
}
\`\`\`

### 2. Get Data by ID
\`\`\`graphql
query GetDataById(\$id: ID!) {
  getDataById(id: \$id) {
    id
    forename
    surname
  }
}
\`\`\`

### 3. Get User Data
\`\`\`graphql
query GetUserData(\$username: String!) {
  getUserData(username: \$username) {
    id
    forename
    surname
  }
}
\`\`\`

## Available Mutations

### 1. Add Data
\`\`\`graphql
mutation AddData(\$id: ID!, \$forename: String!, \$surname: String!) {
  addData(id: \$id, forename: \$forename, surname: \$surname) {
    id
    forename
    surname
  }
}
\`\`\`

### 2. Login
\`\`\`graphql
mutation Login(\$username: String!, \$password: String!) {
  login(username: \$username, password: \$password) {
    username
    access_token
    token_type
    expires_in
  }
}
\`\`\`

## Authentication
Some queries require JWT token:
\`\`\`
Authorization: Bearer <your-jwt-token>
\`\`\`

## Example Requests
\`\`\`bash
# Login
curl -X POST http://localhost:4000/graphql \\
  -H \"Content-Type: application/json\" \\
  -d '{\"query\":\"mutation { login(username: \\\"jk\\\", password: \\\"sala\\\") { access_token } }\"}'

# Get all data (with token)
curl -X POST http://localhost:4000/graphql \\
  -H \"Content-Type: application/json\" \\
  -H \"Authorization: Bearer YOUR_TOKEN\" \\
  -d '{\"query\":\"query { getAllData { id forename } }\"}'
\`\`\`

## Setup
\`\`\`bash
npm install
npm start
\`\`\`

## Testing
\`\`\`bash
npm test
\`\`\`

## Project Structure
- \`server.js\` - Main server
- \`typedefs.js\` - GraphQL schema
- \`resolvers.js\` - GraphQL resolvers
- \`tests/\` - Test files
- \`databases/\` - Database files
- \`middleware/\` - Middleware files" > README.md# graph-ql-8-api
