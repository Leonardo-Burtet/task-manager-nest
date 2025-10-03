import { IsNotEmpty, IsString } from 'class-validator';

export class CreateProjectDto {
  @IsNotEmpty({ message: 'Project name is required' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'Project description is required' })
  @IsString()
  description?: string;
}
