import { Module } from '@nestjs/common';
import { ProjectsController } from './projects/projects.controller';
import { TasksController } from './tasks/tasks.controller';
import { UsersController } from './users/users.controller';
import { ProjectsModule } from 'src/domain/use-cases/projects/projects.module';
import { UsersModule } from 'src/domain/use-cases/users/users.module';
import { TasksModule } from 'src/domain/use-cases/tasks/tasks.module';
import { AuthController } from './auth/auth.controller';
import { AuthService } from 'src/infrastructure/auth/auth.service';

@Module({
  imports: [ProjectsModule, TasksModule, UsersModule, AuthService],
  controllers: [
    ProjectsController,
    TasksController,
    UsersController,
    AuthController,
  ],
  providers: [AuthService],
})
export class ControllersModule {}
