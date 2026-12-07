import { Injectable } from '@nestjs/common';
import { WorkflowsService } from './../workflows/workflows.service';

@Injectable()
export class WebhooksService {
  constructor(
    private readonly workflowsService: WorkflowsService,
  ) {}

  async handle(source: string, payload: any) {
    const event = {
      source,
      payload,
      receivedAt: new Date(),
    };

    return this.workflowsService.triggerByEvent(event);
  }
}
