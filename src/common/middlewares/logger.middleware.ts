import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, _res: Response, next: NextFunction) {
    const method = req.method;
    const url = (req as any).originalUrl ?? req.url;

    // Always log method (requirement).
    console.log(`[LoggerMiddleware] Method: ${method} Url: ${url}`);

    // If body was already parsed by the time middleware runs, log it immediately.
    const hasParsedBody =
      typeof (req as any).body !== 'undefined' &&
      (req as any).body !== null &&
      (typeof (req as any).body !== 'object' ||
        Object.keys((req as any).body).length > 0);
    if (hasParsedBody) {
      console.log('[LoggerMiddleware] Body (parsed):', (req as any).body);
    }

    // Examine req event emitter (requirement). We listen without blocking the request.
    // If request stream already ended, these events won't fire; that's OK.
    let raw = '';
    req.on('data', (chunk: Buffer) => {
      raw += chunk.toString('utf8');
    });
    req.on('end', () => {
      if (raw.length > 0) {
        console.log('[LoggerMiddleware] Body (raw):', raw);
      } else if (!hasParsedBody) {
        console.log('[LoggerMiddleware] Body: <empty>');
      }
    });
    req.on('error', (err: unknown) => {
      console.log(
        '[LoggerMiddleware] Request stream error:',
        err instanceof Error ? err.message : err,
      );
    });

    // Important: do not forget next(), otherwise request will hang.
    next();
  }
}

