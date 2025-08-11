import { IsOptional, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationDto {
    @ApiProperty({
        example: 1,
        description: 'Page number (starts from 1)',
        required: false,
        default: 1,
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page?: number = 1;

    @ApiProperty({
        example: 10,
        description: 'Number of items per page (max 100)',
        required: false,
        default: 10,
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit?: number = 10;
}

export class PaginationMeta {
    @ApiProperty({
        example: 1,
        description: 'Current page number',
    })
    currentPage: number;

    @ApiProperty({
        example: 10,
        description: 'Items per page',
    })
    itemsPerPage: number;

    @ApiProperty({
        example: 25,
        description: 'Total number of items',
    })
    totalItems: number;

    @ApiProperty({
        example: 3,
        description: 'Total number of pages',
    })
    totalPages: number;

    @ApiProperty({
        example: true,
        description: 'Whether there is a next page',
    })
    hasNextPage: boolean;

    @ApiProperty({
        example: false,
        description: 'Whether there is a previous page',
    })
    hasPreviousPage: boolean;
}