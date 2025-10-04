import { Injectable } from '@nestjs/common';
import { BaseUseCase } from '../base-use-case';
import { UsersRepositoryService } from 'src/infrastructure/database/repositories/users.repository.service';
import { IUser } from 'src/domain/interfaces/user.interface';

@Injectable()
export class GetAllUsersService implements BaseUseCase {
  constructor(private readonly usersRepository: UsersRepositoryService) {}

  async execute(): Promise<IUser[]> {
    const usersData = await this.usersRepository.findAll();

    if (!usersData) {
      throw new Error('Users not found');
    }
    return usersData;
  }
}
