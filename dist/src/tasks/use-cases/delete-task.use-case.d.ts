import { TaskRepository } from '../repositories/task.repository';
export declare class DeleteTaskUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    execute(id: string, userId: string): Promise<boolean>;
}
