import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;
if (!secret) {
  throw new Error('JWT_SECRET not set in environment variables');
}

interface AuthPayload {
  userId: number;
}

// Extend Express.Request to include custom user object
declare global {
  namespace Express {
    interface Request {
      user?: { id: number };
    }
  }
}

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: 'Missing token' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, secret) as unknown;

    if (
      typeof decoded === 'object' &&
      decoded !== null &&
      'userId' in decoded &&
      typeof (decoded as any).userId === 'number'
    ) {
      const payload = decoded as AuthPayload;
      req.user = { id: payload.userId };
      next();
    } else {
      return res.status(401).json({ message: 'Invalid token payload' });
    }
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
