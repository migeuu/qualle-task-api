import { TaskRepository } from '../repositories/task.repository';
import { Task } from '../domain/task.entity';
export declare class GetTaskUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    execute(id: string): Promise<Task>;
}
