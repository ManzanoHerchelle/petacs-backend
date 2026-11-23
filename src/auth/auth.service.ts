import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existing = await this.usersRepository.findOne({
      where: { email: registerDto.email },
    });
    if (existing) {
      throw new ConflictException('Email address is already registered.');
    }

    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    const newUser = this.usersRepository.create({
      fullName: registerDto.fullName,
      email: registerDto.email,
      passwordHash,
      userRole: registerDto.userRole || UserRole.TAXPAYER,
      governmentId: registerDto.governmentId,
    });

    const savedUser = await this.usersRepository.save(newUser);
    const { passwordHash: _, ...userWithoutPassword } = savedUser;
    return userWithoutPassword;
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email: loginDto.email })
      .getOne();

    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const payload = {
      sub: user.userId,
      email: user.email,
      userRole: user.userRole,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: {
        userId: user.userId,
        fullName: user.fullName,
        email: user.email,
        userRole: user.userRole,
      },
    };
  }

  async getProfile(userId: number) {
    return await this.usersRepository.findOne({ where: { userId } });
  }
}
