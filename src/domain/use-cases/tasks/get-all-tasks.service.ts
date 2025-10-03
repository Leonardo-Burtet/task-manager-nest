import { Injectable } from '@nestjs/common';
import { TasksRepositoryService } from 'src/infrastructure/database/repositories/tasks.repository.service';
import { UsersRepositoryService } from 'src/infrastructure/database/repositories/users.repository.service';
import { BaseUseCase } from '../base-use-case';
import { ITask } from 'src/domain/interfaces/task.interface';

@Injectable()
export class GetAllTasksService implements BaseUseCase {
  constructor(
    private readonly usersRepository: UsersRepositoryService,
    private readonly taskRepository: TasksRepositoryService,
  ) {}

  async execute(payload: { userId: number }): Promise<ITask[]> {
    const userData = await this.usersRepository.findById(payload.userId);

    if (!userData) {
      throw new Error('User not found');
    }

    const tasks = await this.taskRepository.findAll(userData.id);

    if (!tasks) {
      throw new Error('No tasks found for this user');
    }

    return tasks;
  }
}
