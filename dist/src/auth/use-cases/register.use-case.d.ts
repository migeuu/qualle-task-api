import { JwtService } from '@nestjs/jwt';
import { UserRepository } from '../repositories/user.repository';
import { RegisterInput } from '../dto/register.input';
import { AuthPayload } from '../dto/auth-payload.type';
export declare class RegisterUseCase {
    private readonly userRepository;
    private readonly jwtService;
    constructor(userRepository: UserRepository, jwtService: JwtService);
    execute(input: RegisterInput): Promise<AuthPayload>;
    private buildPayload;
}
