import { UserRepository } from '../repositories/user.repository';
import { User } from '../domain/user.entity';
export declare class GetProfileUseCase {
    private readonly userRepository;
    constructor(userRepository: UserRepository);
    execute(userId: string): Promise<User>;
}
