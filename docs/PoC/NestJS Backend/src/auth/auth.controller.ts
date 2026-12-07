import {
    Controller,
    Post,
    Body,
    NotFoundException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDto } from './dto/login-user.dto';
import { Public } from './decorator/public.decorator';
import { Throttle } from '@nestjs/throttler';
import { docAuthPost } from './auth.doc';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @docAuthPost()
    @Throttle({ default: { limit: Number(process.env.THROTTLE_LOGIN_TRY) || 3, ttl: Number(process.env.THROTTLER_LOGIN_DELAY) || 60000 } })
    @Post('login')
    async login(@Body() dto: LoginUserDto) {
        const user = await this.authService.validateUser(dto.email);
        if (!user) {
            throw new NotFoundException('invalid user');
        }
        return this.authService.login(user);
    }
}
