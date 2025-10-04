import { IProject } from './project.interface';
import { IUser } from './user.interface';

export interface ITask {
  id: number;
  name: string;
  status: 'pending' | 'completed' | 'in_progress';
  project: IProject;
  user: IUser;
}
