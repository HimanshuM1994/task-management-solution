import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    @ApiProperty({
        example: 'himanshu@example.com',
        description: 'User email address (must be unique)',
        format: 'email',
    })
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;

    @ApiProperty({
        example: 'SecurePassword123!',
        description: 'User password (minimum 6 characters)',
        minLength: 6,
        type: String,
    })
    @IsString()
    @MinLength(6, { message: 'Password must be at least 6 characters long' })
    password: string;
}