import { ApiProperty } from '@nestjs/swagger';

export class UserDto {
  @ApiProperty({
    example: 1,
    description: 'User unique identifier',
  })
  id: number;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'User email address',
  })
  email: string;
}

export class AuthDataDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token',
  })
  access_token: string;

  @ApiProperty({
    type: UserDto,
    description: 'User information',
  })
  user: UserDto;
}

export class AuthResponseDto {
  @ApiProperty({
    example: 201,
    description: 'HTTP status code',
  })
  statusCode: number;

  @ApiProperty({
    example: 'User registered successfully',
    description: 'Response message',
  })
  message: string;

  @ApiProperty({
    example: 'success',
    enum: ['success', 'error'],
    description: 'Response status',
  })
  status: string;

  @ApiProperty({
    type: AuthDataDto,
    description: 'Response data',
  })
  data: AuthDataDto;
}

export class ErrorResponseDto {
  @ApiProperty({
    example: 400,
    description: 'HTTP status code',
  })
  statusCode: number;

  @ApiProperty({
    example: 'Invalid credentials',
    description: 'Error message',
  })
  message: string;

  @ApiProperty({
    example: 'error',
    enum: ['success', 'error'],
    description: 'Response status',
  })
  status: string;

  @ApiProperty({
    example: 'Unauthorized',
    description: 'Error details',
    required: false,
  })
  error?: string;
}