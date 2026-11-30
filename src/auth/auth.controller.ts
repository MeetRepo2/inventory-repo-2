import { Controller, Body, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthDto } from './auth-dto/auth-dto.js';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('register')
    register(@Body() body: AuthDto) {
        return this.authService.register(body.email, body.passWord);
    }

    @Post('login')
    login(@Body() body: AuthDto) {
        return this.authService.login(body.email, body.passWord);
    }
}
