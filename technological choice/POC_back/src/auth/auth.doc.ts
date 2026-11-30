import { applyDecorators } from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { LoginUserDto } from "./dto/login-user.dto";

export function docAuthPost() {
    return applyDecorators(
        ApiOperation({
            summary: 'try to be auth',
            description: 'Submits an auth attemps.',
        }),
        ApiBody({
            type: LoginUserDto,
            description: 'Data submitted for the processing.',
        }),
        ApiResponse({
            status: 201,
            description: 'auth successed.',
            schema: {
                example: {
                    access_token: "jwt-token",
                    user: {email: "test@test.com", name: "test1"},
                }
            },
        }),
        ApiResponse({
            status: 400,
            description: 'Error: Bad request',
            schema: {
                example: {
                    statusCode: 400,
                    message: 'email should not be empty',
                    error: 'Bad request',
                },
            },
        }),
        ApiResponse({
            status: 404,
            description: 'Error: Not Found',
            schema: {
                example: {
                    statusCode: 404,
                    message: "user not found",
                    error: 'Not found',
                },
            },
        }),
        ApiResponse({
            status: 422,
            description: 'Error: Unprocessable Entity',
            schema: {
                example: {
                    statusCode: 422,
                    message: [
                        'email must be an email',
                        'password must be longer than or equal to 8 characters',
                        'role must be one of the following values: common, admin',
                    ],
                    error: 'Unprocessable Entity',
                },
            },
        }),
    );
}
