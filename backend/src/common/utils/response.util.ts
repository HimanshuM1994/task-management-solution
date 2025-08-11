export interface ApiResponse<T = any> {
    statusCode: number;
    message: string;
    status: 'success' | 'error';
    responseData?: T;
    error?: string;
}

export class ResponseUtil {
    static success<T>(
        responseData: T,
        message: string = 'Operation successful',
        statusCode: number = 200,
    ): ApiResponse<T> {
        return {
            statusCode,
            message,
            status: 'success',
            responseData,
        };
    }

    static error(
        message: string,
        statusCode: number = 400,
        error?: string,
    ): ApiResponse {
        return {
            statusCode,
            message,
            status: 'error',
            error,
        };
    }
}