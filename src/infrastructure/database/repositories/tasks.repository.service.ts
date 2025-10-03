import { Injectable } from '@nestjs/common';
import { TaskEntity } from '../entities/task.entity';
import { DataSource, DeepPartial, Repository } from 'typeorm';
import { ITasksRepository } from 'src/domain/repositories/tasks-repository.interface';
import { ITask } from 'src/domain/interfaces/task.interface';

@Injectable()
export class TasksRepositoryService
  extends Repository<TaskEntity>
  implements ITasksRepository
{
  constructor(private dataSource: DataSource) {
    super(TaskEntity, dataSource.createEntityManager());
  }
  findAll(userId: number): Promise<ITask[]> {
    return this.findBy({ user: { id: userId } });
  }
  findById(userId: number, id: number): Promise<ITask> {
    return this.findOneByOrFail({ id, user: { id: userId } });
  }
  add(payload: DeepPartial<ITask>): Promise<ITask> {
    return this.save(payload);
  }
  updateById(id: number, payload: DeepPartial<ITask>) {
    return this.update(id, payload);
  }
}
