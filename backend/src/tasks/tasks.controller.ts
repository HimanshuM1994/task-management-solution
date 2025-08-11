import { Body, Controller, Delete, ForbiddenException, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Query, Req, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { ErrorResponseDto } from 'src/auth/dto/auth-response.dto';
import { TaskResponseDto, TasksResponseDto } from './dto/task-response.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PaginationDto } from 'src/common/utils/pagination.dto';

@Controller('tasks')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)

export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Post()
    async create(
        @Body(ValidationPipe) createTaskDto: CreateTaskDto,
        @Req() request: Request,
    ) {
        const user = request['user'];
        return this.tasksService.create(createTaskDto);
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return this.tasksService.findOne(id);
    }

    @Put(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(ValidationPipe) updateTaskDto: UpdateTaskDto,
    ) {
        return this.tasksService.update(id, updateTaskDto);
    }

    @Delete(':id')
    async remove(@Param('id', ParseIntPipe) id: number) {
        return this.tasksService.remove(id);
    }

    @Get('user-tasks/:userId')
    async findAll(
        @Param('userId', ParseIntPipe) userId: number,
        @Query(ValidationPipe) paginationDto: PaginationDto,

    ) {
        if (userId !== userId) {
            throw new ForbiddenException('You can only access your own tasks');
        }

        return this.tasksService.findAll(userId, paginationDto);
    }
}
