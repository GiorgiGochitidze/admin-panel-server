import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../entities/auth.entity';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { JwtPayload } from '../strategies/jwt.strategy';

@Injectable()
export class RolesGuard implements CanActivate {
  // Reflector reads metadata attached to route handlers via decorators
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Read the roles array stored by @Roles() on the route handler or controller
    // getAllAndOverride checks the method first, then the class — method wins if both exist
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no @Roles() decorator was used, the route is open to any authenticated user
    if (!requiredRoles) return true;

    // req.user was attached by JwtAuthGuard (which must run before this guard)
    const { user } = context.switchToHttp().getRequest<{ user: JwtPayload }>();

    // Check if the user's role is in the required roles list
    const hasRole = requiredRoles.includes(user.role);
    if (!hasRole) throw new ForbiddenException('Insufficient permissions');
    return true;
  }
}
