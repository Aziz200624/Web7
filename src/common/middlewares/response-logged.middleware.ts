import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

@Injectable()
export class ResponseLoggedMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = process.hrtime.bigint();

    res.on('finish', () => {
      const durationMs = Number(process.hrtime.bigint() - start) / 1e6;
      const baseUrl = req.baseUrl || '';
      const statusCode = res.statusCode;

      console.log(
        `[ResponseLoggedMiddleware] BaseUrl: ${baseUrl} StatusCode: ${statusCode} ResponseTime: ${durationMs.toFixed(
          1,
        )}ms`,
      );
    });

    next();
  }
}

