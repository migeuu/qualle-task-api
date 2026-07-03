import { TaskRepository } from '../repositories/task.repository';
import { TaskFilterInput } from '../dto/task-filter.input';
import { PaginationInput } from '../dto/pagination.input';
export declare class ListTasksUseCase {
    private readonly taskRepository;
    constructor(taskRepository: TaskRepository);
    execute(filter?: TaskFilterInput, pagination?: PaginationInput): Promise<{
        items: any[];
        total: number;
    }>;
}
