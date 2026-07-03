import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UserRepository } from '../repositories/user.repository';
import { User } from '../domain/user.entity';
import { RegisterInput } from '../dto/register.input';
import { AuthPayload } from '../dto/auth-payload.type';
import { EmailAlreadyInUseException } from '../../shared/exceptions/business.exceptions';

@Injectable()
export class RegisterUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async execute(input: RegisterInput): Promise<AuthPayload> {
    const existing = await this.userRepository.findByEmail(input.email);

    if (existing) {
      throw new EmailAlreadyInUseException();
    }

    const hashedPassword = await bcrypt.hash(input.password, 10);

    const user = await this.userRepository.create({
      email: input.email,
      password: hashedPassword,
      name: input.name,
    });

    return this.buildPayload(user);
  }

  private buildPayload(user: User): AuthPayload {
    const payload = { sub: user.id, email: user.email };
    return {
      accessToken: this.jwtService.sign(payload),
      user,
    };
  }
}
