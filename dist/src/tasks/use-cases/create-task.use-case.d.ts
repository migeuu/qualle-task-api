import { TaskRepository } from '../repositories/task.repository';
import { UserRepository } from '../../auth/repositories/user.repository';
import { EventsService } from '../../events/events.service';
import { Task } from '../domain/task.entity';
import { CreateTaskInput } from '../dto/create-task.input';
export declare class CreateTaskUseCase {
    private readonly taskRepository;
    private readonly userRepository;
    private readonly eventsService;
    constructor(taskRepository: TaskRepository, userRepository: UserRepository, eventsService: EventsService);
    execute(input: CreateTaskInput, userId: string): Promise<Task>;
}
