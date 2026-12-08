import { Controller, Post, Body, Param } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @ApiBearerAuth('JWT')
  @Post(':source')
  async receive(
    @Param('source') source: string,
    @Body() payload: any,
  ) {
    return this.webhooksService.handle(source, payload);
  }
}
