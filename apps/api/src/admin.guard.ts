import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import crypto from 'node:crypto';
import type { Request } from 'express';

export const ADMIN_COOKIE_NAME = 'epe_admin';

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'easypeasy-admin-2026';
}

function getSecret(): string {
  return process.env.SESSION_SECRET || `${getAdminPassword()}_hmac_secret`;
}

export function signAdminToken(payload: string): string {
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return false;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
  return (
    sig.length === expected.length &&
    crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))
  );
}

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const cookieToken = req.cookies?.[ADMIN_COOKIE_NAME] as string | undefined;
    if (verifyAdminToken(cookieToken)) return true;

    const headerPass = req.headers['x-admin-password'];
    if (typeof headerPass === 'string' && headerPass === getAdminPassword()) {
      return true;
    }

    throw new UnauthorizedException('Admin authentication required');
  }
}
