import { JwtService } from '@nestjs/jwt';
import { UserRepository } from '../repositories/user.repository';
import { LoginInput } from '../dto/login.input';
import { AuthPayload } from '../dto/auth-payload.type';
export declare class LoginUseCase {
    private readonly userRepository;
    private readonly jwtService;
    constructor(userRepository: UserRepository, jwtService: JwtService);
    execute(input: LoginInput): Promise<AuthPayload>;
    private buildPayload;
}
