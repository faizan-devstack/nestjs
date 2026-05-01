import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const isAdmin = request.headers['x-admin'] === 'true';

    if (!isAdmin) {
      throw new ForbiddenException('Only admins can access this resource');
    }

    return true;
  }
}
