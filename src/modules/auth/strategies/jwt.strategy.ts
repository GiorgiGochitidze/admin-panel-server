import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserRole } from '../entities/auth.entity';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import type { Request } from 'express';

// Shape of the data encoded inside every JWT
export interface JwtPayload {
  id: string;
  email: string;
  role: UserRole;
}

@Injectable()
// Registered under the name 'jwt' — JwtAuthGuard references this name
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      // Extract the token from the access_token cookie on every request
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => req?.cookies?.access_token as string | null,
      ]),
      // Passport will reject expired tokens automatically
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET!,
    });
  }

  // Called by Passport after signature and expiry are verified
  // Whatever is returned here gets attached to req.user
  validate(payload: JwtPayload): JwtPayload {
    if (!payload?.id) throw new UnauthorizedException();
    return payload; // → req.user = { id, email, role }
  }
}
