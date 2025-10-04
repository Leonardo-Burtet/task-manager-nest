import { Module } from '@nestjs/common';
import { GetAllTasksService } from './get-all-tasks.service';
import { GetTaskByIdService } from './get-task-by-id.service';
import { CreateTaskService } from './create-task.service';
import { DatabaseModule } from 'src/infrastructure/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [GetAllTasksService, GetTaskByIdService, CreateTaskService],
  exports: [GetAllTasksService, GetTaskByIdService, CreateTaskService],
})
export class TasksModule {}
