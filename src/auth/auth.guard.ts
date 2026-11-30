import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) { }

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('no token provided');
    }

    const token = authHeader.split(' ')[1];

    try {
      const paylaod = await this.jwtService.verifyAsync(token);
      request.user = paylaod;
      return true;
    }
    catch {
      throw new UnauthorizedException('Invalid or expired token provided.')
    }
  }
}
