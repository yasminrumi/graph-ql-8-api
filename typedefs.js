export const typeDefs = `
"""
Authentication payload returned after a successful login.
Contains the JWT token and related metadata.
"""
type AuthPayload {
  "The access token generated for the user"
  access_token: String!
  "The username used for login"
  username: String!
  "The needed Bearer token"
  token_type: String!
  "Time until the token expires"
  expires_in: String!
}

"""
Represents an application user.
"""
type User {
  "Unique username of the user"
  username: String!
  "All data records linked to this user"
  userOwnData: [Data!]!
}

"""
Single data record stored in the database.
"""
type Data {
  "Unique identifier of the record"
  id: ID!
  "Person's first name"
  forename: String!
  "Person's last name"
  surname: String!
}

type Query {
  """
  Retrieve all data records from the database.
  Requires a valid Authorization Bearer token.
  """
  getAllData: [Data!]!

  "Retrieve a specific record from the database by its id."
  getDataById(id: ID!): Data!

  """
  Retrieve all data records that belong to a given username.
  """
  getUserData(username: String!): [Data!]
}

type Mutation {
  """
  Create a new data record.
  Fails if a record with the same id already exists.
  """
  addData(
    id: ID!
    forename: String!
    surname: String!
  ): Data

  """
  Login with username and password.
  Returns a JWT access token on success.
  """
  login(username: String!, password: String!): AuthPayload
}
`;
