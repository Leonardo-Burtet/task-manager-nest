import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
  Req,
} from '@nestjs/common';
import { IUser } from 'src/domain/interfaces/user.interface';
import { CreateUserService } from 'src/domain/use-cases/users/create-user.service';
import { GetAllUsersService } from 'src/domain/use-cases/users/get-all-users.service';
import { GetUserByIdService } from 'src/domain/use-cases/users/get-user-by-id.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { Public } from 'src/gateways/guards/auth-guard.service';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserService,
    private readonly getAllUsersUseCase: GetAllUsersService,
    private readonly getUserByIdUseCase: GetUserByIdService,
  ) {}

  @Get()
  findAll(): Promise<IUser[]> {
    try {
      return this.getAllUsersUseCase.execute();
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Get(':id')
  findById(@Req() request, @Param('id') id: number): Promise<IUser | null> {
    try {
      return this.getUserByIdUseCase.execute(id);
    } catch (error) {
      throw new NotFoundException(error);
    }
  }

  @Post()
  @Public()
  create(@Req() request, @Body() createUserDto: CreateUserDto) {
    try {
      return this.createUserUseCase.execute(createUserDto);
    } catch (error) {
      throw new NotFoundException(error);
    }
  }
}
