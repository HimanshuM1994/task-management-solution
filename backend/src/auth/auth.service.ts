import { ConflictException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { ApiResponse, ResponseUtil } from 'src/common/utils/response.util';
import { hash, compare } from 'bcrypt';

@Injectable()
export class AuthService {

    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: RegisterDto): Promise<ApiResponse> {
        const { email, password } = registerDto;

        // Check if user already exists
        const existingUser = await this.prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            throw new ConflictException('User with this email already exists');
        }

        // Hash password
        const hashedPassword = await hash(password, 10);

        // Create user
        const user = await this.prisma.user.create({
            data: {
                email,
                password: hashedPassword,
            },
        });

        const responseData = {
            // access_token: token,
            user: {
                id: user.id,
                email: user.email,
            },
        };

        return ResponseUtil.success(
            responseData,
            'User registered successfully',
            HttpStatus.CREATED,
        );
    }

    async login(loginDto: LoginDto): Promise<ApiResponse> {
        const { email, password } = loginDto;

        // Find user
        const user = await this.prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Verify password
        const isPasswordValid = await compare(password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        // Generate JWT token
        const payload = { sub: user.id, email: user.email, id: user.id };
        const token = await this.jwtService.signAsync(payload);

        const responseData = {
            access_token: token,
            user: {
                id: user.id,
                email: user.email,
            },
        };

        return ResponseUtil.success(
            responseData,
            'User logged in successfully',
            HttpStatus.OK,
        );
    }

}
