"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.docAuthPost = docAuthPost;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const login_user_dto_1 = require("./dto/login-user.dto");
function docAuthPost() {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiOperation)({
        summary: 'try to be auth',
        description: 'Submits an auth attemps.',
    }), (0, swagger_1.ApiBody)({
        type: login_user_dto_1.LoginUserDto,
        description: 'Data submitted for the processing.',
    }), (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'auth successed.',
        schema: {
            example: {
                access_token: "jwt-token",
                user: { email: "test@test.com", name: "test1" },
            }
        },
    }), (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Error: Bad request',
        schema: {
            example: {
                statusCode: 400,
                message: 'email should not be empty',
                error: 'Bad request',
            },
        },
    }), (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Error: Not Found',
        schema: {
            example: {
                statusCode: 404,
                message: "user not found",
                error: 'Not found',
            },
        },
    }), (0, swagger_1.ApiResponse)({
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
    }));
}
//# sourceMappingURL=auth.doc.js.map