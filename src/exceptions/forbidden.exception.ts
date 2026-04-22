import { HttpException, HttpStatus } from '@nestjs/common';

export class ForbiddenException extends HttpException {
  constructor() {
    super('Access denied', HttpStatus.FORBIDDEN);
  }
}

