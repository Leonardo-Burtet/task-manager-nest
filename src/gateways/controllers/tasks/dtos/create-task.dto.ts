import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty({ message: 'Task name is required' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'Task status is required' })
  @IsString()
  status: 'pending' | 'in_progress' | 'completed';

  @IsNumber()
  projectId: number;
}
