import { Reflector } from '@nestjs/core';

// Stores allowed roles in route metadata, e.g. @Roles('admin')
export const Roles = Reflector.createDecorator<string[]>();

