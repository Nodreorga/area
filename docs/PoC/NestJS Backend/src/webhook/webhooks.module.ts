import { Module } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { WebhooksController } from './webhooks.controller';
import { WorkflowsService } from '../workflows/workflows.service';

@Module({
  controllers: [WebhooksController],
  providers: [WebhooksService, WorkflowsService],
  exports: [WebhooksService],
})

export class WebhookModule {}
