import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { ApiResponse, ResponseUtil } from 'src/common/utils/response.util';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { PaginationDto } from 'src/common/utils/pagination.dto';

@Injectable()
export class TasksService {
    constructor(private prisma: PrismaService) { }

    async create(createTaskDto: CreateTaskDto): Promise<ApiResponse> {

        const task = await this.prisma.task.create({
            data: {
                ...createTaskDto,
                dueDate: new Date(createTaskDto.dueDate),
                // userId: createTaskDto.userId,
            },
        });

        return ResponseUtil.success(
            task,
            'Task created successfully',
            HttpStatus.CREATED,
        );
    }

    async findOne(id: number): Promise<ApiResponse> {
        const task = await this.prisma.task.findUnique({
            where: { id },
        });

        if (!task) {
            throw new NotFoundException('Task not found');
        }

        return ResponseUtil.success(
            task,
            'Task retrieved successfully',
            HttpStatus.OK,
        );
    }

    async update(id: number, updateTaskDto: UpdateTaskDto): Promise<ApiResponse> {
        try {
            const updatedTask = await this.prisma.task.update({
                where: { id },
                data: {
                    ...updateTaskDto,
                    ...(updateTaskDto.dueDate && { dueDate: new Date(updateTaskDto.dueDate) }),
                },
            });

            return ResponseUtil.success(
                updatedTask,
                'Task updated successfully',
                HttpStatus.OK,
            );
        } catch (error) {
            throw new NotFoundException('Task not found');
        }
    }

    async remove(id: number): Promise<ApiResponse> {
        try {
            await this.prisma.task.delete({
                where: { id },
            });

            return ResponseUtil.success(
                null,
                'Task deleted successfully',
                HttpStatus.OK,
            );
        } catch (error) {
            throw new NotFoundException('Task not found');
        }
    }

    async findAll(userId: number, paginationDto: PaginationDto): Promise<ApiResponse> {
        const { page = 1, limit = 10 } = paginationDto;
        const skip = (page - 1) * limit;

        // Get total count and paginated tasks
        const [totalItems, tasks] = await Promise.all([
            this.prisma.task.count({ where: { userId } }),
            this.prisma.task.findMany({
                where: { userId },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit,
            }),
        ]);

        // Calculate pagination meta
        const totalPages = Math.ceil(totalItems / limit);
        const responseData = {
            tasks,
            pagination: {
                currentPage: page,
                itemsPerPage: limit,
                totalItems,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1,
            },
        };

        return ResponseUtil.success(
            responseData,
            'Tasks retrieved successfully',
            HttpStatus.OK,
        );
    }
}
