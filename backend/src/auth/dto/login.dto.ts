import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
    @ApiProperty({
        example: 'himanshu@example.com',
        description: 'Registered user email address',
        format: 'email',
    })
    @IsEmail({}, { message: 'Please provide a valid email address' })
    email: string;


    @ApiProperty({
    example: 'SecurePassword123!',
    description: 'User password',
    type: String,
  })
    @IsString()
    password: string;
}