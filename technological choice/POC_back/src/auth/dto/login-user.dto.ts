import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, MaxLength } from 'class-validator';

export class LoginUserDto {
  @ApiProperty({
    description: "user's email",
    example: 'fake.email@extension.com',
  })
  @MaxLength(320)
  @IsEmail()
  email: string;
}
