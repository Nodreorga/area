import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { WorkflowsService } from './workflows.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('workflows')
export class WorkflowsController {
  constructor(
    private readonly workflowsService: WorkflowsService,
  ) {}

  @ApiBearerAuth('JWT')
  @Post()
  async create(@Body() workflow: any) {
    return this.workflowsService.create(workflow);
  }

  @ApiBearerAuth('JWT')
  @Post(':id/execute')
  async execute(@Param('id') id: string) {
    return this.workflowsService.execute(id);
  }

  @ApiBearerAuth('JWT')
  @Get()
  async findAll() {
    return this.workflowsService.findAll();
  }

  @ApiBearerAuth('JWT')
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.workflowsService.findOne(id);
  }
}
