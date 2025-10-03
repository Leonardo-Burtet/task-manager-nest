import { Module } from '@nestjs/common';
import { CreateUserService } from './create-user.service';
import { GetUserByIdService } from './get-user-by-id.service';
import { GetAllUsersService } from './get-all-users.service';

@Module({
  providers: [CreateUserService, GetUserByIdService, GetAllUsersService],
})
export class UsersModule {}
