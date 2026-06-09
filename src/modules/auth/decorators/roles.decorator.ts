import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../entities/auth.entity';

// The key used to store and retrieve roles metadata
export const ROLES_KEY = 'roles';

// @Roles('admin', 'manager') — attaches the roles array to the route as metadata
// RolesGuard reads this metadata at request time via Reflector
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
