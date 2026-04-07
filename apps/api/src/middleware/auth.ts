import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { users } from '../data/store.js';

interface JwtPayload {
  userId: string;
  role: string;
}

export function authRequired(request: Request, response: Response, next: NextFunction) {
  const header = request.headers.authorization;

  if (!header?.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Missing authorization token' });
  }

  const token = header.slice(7);

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload;
    const user = users.find((item) => item.id === decoded.userId);

    if (!user) {
      return response.status(401).json({ message: 'Invalid token' });
    }

    request.user = user;
    request.role = user.role;
    return next();
  } catch {
    return response.status(401).json({ message: 'Token verification failed' });
  }
}

export function requireRole(...roles: string[]) {
  return (request: Request, response: Response, next: NextFunction) => {
    if (!request.user) {
      return response.status(401).json({ message: 'Authentication required' });
    }

    if (!roles.includes(request.user.role)) {
      return response.status(403).json({ message: 'Forbidden' });
    }

    return next();
  };
}
