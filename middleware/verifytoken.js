import jwt from 'jsonwebtoken';

export const verifyToken = (authHeader) => {
  if (!authHeader) return null;

  // Expecting "Bearer <token>"
  const parts = authHeader.split(' ');
  const token = parts.length === 2 ? parts[1] : authHeader;

  try {
    const decoded = jwt.verify(token, 'my_secret_key');
    return { username: decoded.username };
  } catch (err) {
    return null;
  }
};
