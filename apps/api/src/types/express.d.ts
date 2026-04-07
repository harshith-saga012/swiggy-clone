import type { Role, User } from '../data/store.js';

declare global {
  namespace Express {
    interface Request {
      user?: User;
      role?: Role;
    }
  }
}

export {};
