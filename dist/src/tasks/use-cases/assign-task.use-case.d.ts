import { TaskRepository } from '../repositories/task.repository';
import { UserRepository } from '../../auth/repositories/user.repository';
import { EventsService } from '../../events/events.service';
import { Task } from '../domain/task.entity';
export declare class AssignTaskUseCase {
    private readonly taskRepository;
    private readonly userRepository;
    private readonly eventsService;
    constructor(taskRepository: TaskRepository, userRepository: UserRepository, eventsService: EventsService);
    execute(taskId: string, userId: string): Promise<Task>;
}
