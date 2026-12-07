import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class WorkflowsService {
  private workflows: any[] = [];

  async create(workflow: any) {
    const newWorkflow = {
      id: crypto.randomUUID(),
      ...workflow,
      status: 'pending',
    };

    this.workflows.push(newWorkflow);

    return newWorkflow;
  }

  async execute(id: string) {
    const workflow = this.workflows.find(workflow => workflow.id === id);

    if (!workflow) {
      throw new NotFoundException('Workflow not found');
    }

    workflow.status = 'running';

    try {
      for (const action of workflow.actions) {
        console.log('Executing:', action);
      }

      workflow.status = 'completed';

      return workflow;
    } catch (error) {
      workflow.status = 'failed';
      throw error;
    }
  }

  async triggerByEvent(event: any) {
    return {
      success: true,
      event,
      message: 'Event processed',
    };
  }

  async findAll() {
    return this.workflows;
  }

  async findOne(id: string) {
    const workflow = this.workflows.find(workflow => workflow.id === id);

    if (!workflow) {
      throw new NotFoundException('Workflow not found');
    }

    return workflow;
  }
}
