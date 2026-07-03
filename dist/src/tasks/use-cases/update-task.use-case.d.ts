import { TaskRepository } from '../repositories/task.repository';
import { EventsService } from '../../events/events.service';
import { Task } from '../domain/task.entity';
import { UpdateTaskInput } from '../dto/update-task.input';
export declare class UpdateTaskUseCase {
    private readonly taskRepository;
    private readonly eventsService;
    constructor(taskRepository: TaskRepository, eventsService: EventsService);
    execute(input: UpdateTaskInput, userId: string): Promise<Task>;
}
