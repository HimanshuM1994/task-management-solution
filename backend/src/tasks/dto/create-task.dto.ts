import { IsString, IsNotEmpty, IsOptional, IsDateString, IsEnum, IsInt, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum TaskStatus {
  TODO = 'To Do',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
}

export class CreateTaskDto {
  @ApiProperty({
    example: 'Complete project documentation',
    description: 'Task title',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Write comprehensive documentation for the project',
    description: 'Task description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'To Do',
    enum: TaskStatus,
    description: 'Task status',
    default: TaskStatus.TODO,
  })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @ApiProperty({
    example: '2024-12-31T23:59:59.000Z',
    description: 'Task due date',
  })
  @IsDateString()
  dueDate: string;

  @ApiProperty({
    example: 1,
    description: 'User ID who owns this task',
  })
  @IsInt()
  @IsPositive()
  userId: number;
}