import { AuthService } from './auth.service.js';
import { AuthDto } from './auth-dto/auth-dto.js';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(body: AuthDto): Promise<{
        id: number;
        email: string;
    }>;
    login(body: AuthDto): Promise<{
        access_token: string;
    }>;
}
