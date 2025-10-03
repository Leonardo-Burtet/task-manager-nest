import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Req,
} from '@nestjs/common';

import { CreateTaskDto } from './dtos/create-task.dto';
import { GetTaskByIdService } from 'src/domain/use-cases/tasks/get-task-by-id.service';
import { ITask } from 'src/domain/interfaces/task.interface';
import { CreateTaskService } from 'src/domain/use-cases/tasks/create-task.service';
import { GetAllTasksService } from 'src/domain/use-cases/tasks/get-all-tasks.service';

const loggedUser = 1;

@Controller('tasks')
export class TasksController {
  constructor(
    private readonly createTaskUseCase: CreateTaskService,
    private readonly getAllTasksUseCase: GetAllTasksService,
    private readonly getTaskByIdUseCase: GetTaskByIdService,
  ) {}

  @Get()
  findAll(): Promise<ITask[]> {
    try {
      return this.getAllTasksUseCase.execute({ userId: loggedUser });
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Get(':id')
  findById(@Req() request, @Param('id') id: number): Promise<ITask> {
    try {
      return this.getTaskByIdUseCase.execute({
        taskId: id,
        userId: loggedUser,
      });
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Post()
  create(@Req() request, @Body() createTaskDto: CreateTaskDto) {
    try {
      return this.createTaskUseCase.execute({
        task: createTaskDto,
        userId: loggedUser,
      });
    } catch (error) {
      throw new NotFoundException(error);
    }
  }
}
