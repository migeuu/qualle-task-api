import { User } from './domain/user.entity';
import { RegisterInput } from './dto/register.input';
import { LoginInput } from './dto/login.input';
import { AuthPayload } from './dto/auth-payload.type';
import { RegisterUseCase } from './use-cases/register.use-case';
import { LoginUseCase } from './use-cases/login.use-case';
import { GetProfileUseCase } from './use-cases/get-profile.use-case';
export declare class AuthResolver {
    private readonly registerUseCase;
    private readonly loginUseCase;
    private readonly getProfileUseCase;
    constructor(registerUseCase: RegisterUseCase, loginUseCase: LoginUseCase, getProfileUseCase: GetProfileUseCase);
    register(input: RegisterInput): Promise<AuthPayload>;
    login(input: LoginInput): Promise<AuthPayload>;
    me(user: {
        sub: string;
    }): Promise<User>;
}
