import { ApiProperty } from '@nestjs/swagger';
import { TaskStatus } from './create-task.dto';

export class TaskDto {
  @ApiProperty({
    example: 1,
    description: 'Task unique identifier',
  })
  id: number;

  @ApiProperty({
    example: 'Complete project documentation',
    description: 'Task title',
  })
  title: string;

  @ApiProperty({
    example: 'Write comprehensive documentation for the project',
    description: 'Task description',
    nullable: true,
  })
  description: string | null;

  @ApiProperty({
    example: 'To Do',
    enum: TaskStatus,
    description: 'Task status',
  })
  status: string;

  @ApiProperty({
    example: '2024-12-31T23:59:59.000Z',
    description: 'Task due date',
  })
  dueDate: string;

  @ApiProperty({
    example: 1,
    description: 'User ID who owns this task',
  })
  userId: number;

  @ApiProperty({
    example: '2024-08-09T10:30:00.000Z',
    description: 'Task creation date',
  })
  createdAt: string;

  @ApiProperty({
    example: '2024-08-09T10:30:00.000Z',
    description: 'Task last update date',
  })
  updatedAt: string;
}

export class TaskResponseDto {
  @ApiProperty({
    example: 200,
    description: 'HTTP status code',
  })
  statusCode: number;

  @ApiProperty({
    example: 'Task retrieved successfully',
    description: 'Response message',
  })
  message: string;

  @ApiProperty({
    example: 'success',
    enum: ['success', 'error'],
  })
  status: string;

  @ApiProperty({
    type: TaskDto,
    description: 'Task data',
  })
  data: TaskDto;
}

export class TasksResponseDto {
  @ApiProperty({
    example: 200,
    description: 'HTTP status code',
  })
  statusCode: number;

  @ApiProperty({
    example: 'Tasks retrieved successfully',
    description: 'Response message',
  })
  message: string;

  @ApiProperty({
    example: 'success',
    enum: ['success', 'error'],
  })
  status: string;

  @ApiProperty({
    type: [TaskDto],
    description: 'Array of tasks',
  })
  data: TaskDto[];
}