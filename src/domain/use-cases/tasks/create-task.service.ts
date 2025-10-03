import { Injectable } from '@nestjs/common';
import { BaseUseCase } from '../base-use-case';
import { UsersRepositoryService } from 'src/infrastructure/database/repositories/users.repository.service';
import { ProjectsRepositoryService } from 'src/infrastructure/database/repositories/projects.repository.service';
import { TasksRepositoryService } from 'src/infrastructure/database/repositories/tasks.repository.service';
import { CreateTaskDto } from 'src/gateways/controllers/tasks/dtos/create-task.dto';
import { ITask } from 'src/domain/interfaces/task.interface';

@Injectable()
export class CreateTaskService implements BaseUseCase {
  constructor(
    private readonly usersRepository: UsersRepositoryService,
    private readonly projectRepository: ProjectsRepositoryService,
    private readonly taskRepository: TasksRepositoryService,
  ) {}

  async execute(payload: {
    task: CreateTaskDto;
    userId: number;
  }): Promise<ITask> {
    const { userId, task } = payload;

    const userData = await this.usersRepository.findById(userId);

    const projectData = await this.projectRepository.findById(
      task.projectId,
      userId,
    );

    if (!userData) {
      throw new Error('User not found');
    }

    if (!projectData) {
      throw new Error('Project not found');
    }

    const createdTask = await this.taskRepository.add({
      name: task.name,
      status: task.status,
      project: { id: projectData.id },
      user: { id: userData.id },
    });

    if (!createdTask) {
      throw new Error('Task could not be created');
    }

    return createdTask;
  }
}
