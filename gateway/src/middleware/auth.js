import { config } from '../config/config.js';
import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
  const apiKey = req.header(config.apiKeyHeader);
  
  if (!apiKey) {
    return res.status(401).json({ error: 'API key required' });
  }
  
  if (apiKey !== process.env.VALID_API_KEY) {
    return res.status(403).json({ error: 'Invalid API key' });
  }
  
  const authHeader = req.header('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    try {
      req.user = jwt.verify(token, config.jwtSecret);
    } catch (err) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  }
  
  next();
};