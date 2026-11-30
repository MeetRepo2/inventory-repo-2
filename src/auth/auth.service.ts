import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import * as bycrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwt: JwtService
    ) { }

    async register(email: string, password: string) {
        const existingUser = await this.prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }

        const hashedPassword: string = await bycrypt.hash(password, 10);

        try {
            const user = await this.prisma.user.create({ data: { email, password: hashedPassword } });
            return { id: user.id, email: user.email };
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('User with this email already exists');
            }
            throw error;
        }
    }

    async login(email: string, password: string) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) {
            throw new UnauthorizedException('Invalid Credentials');
        }

        const isMatch = await bycrypt.compare(password, user.password);
        if (!isMatch) {
            throw new UnauthorizedException('Invalid Credentials');
        }

        const token = await this.jwt.signAsync({
            sub: user.id,
            email: user.email
        });

        return { access_token: token };
    }
}
