import type { NextFunction, Request, Response } from 'express';

export function notFoundHandler(request: Request, response: Response) {
  response.status(404).json({ message: `Route not found: ${request.method} ${request.originalUrl}` });
}

export function errorHandler(error: unknown, request: Request, response: Response, next: NextFunction) {
  const message = error instanceof Error ? error.message : 'Unexpected server error';
  response.status(500).json({ message, path: request.originalUrl });
}
