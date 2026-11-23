import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findAll() {
    return await this.usersRepository.find();
  }

  async findOne(id: number) {
    const user = await this.usersRepository.findOne({ where: { userId: id } });
    if (!user) throw new NotFoundException(`No user exists with ID ${id}.`);
    return user;
  }

  async updateRole(id: number, userRole: UserRole) {
    const user = await this.findOne(id);
    user.userRole = userRole;
    return await this.usersRepository.save(user);
  }
}
