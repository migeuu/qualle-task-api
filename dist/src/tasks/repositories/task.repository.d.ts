import { Repository } from 'typeorm';
import { Task } from '../domain/task.entity';
import { TaskFilterInput } from '../dto/task-filter.input';
import { PaginationInput } from '../dto/pagination.input';
export declare class TaskRepository {
    private readonly repo;
    constructor(repo: Repository<Task>);
    findById(id: string): Promise<Task | null>;
    findByIdWithAssignees(id: string): Promise<Task | null>;
    findAll(filter?: TaskFilterInput, pagination?: PaginationInput): Promise<{
        items: Task[];
        total: number;
    }>;
    create(data: Partial<Task>): Promise<Task>;
    save(task: Task): Promise<Task>;
    delete(id: string): Promise<boolean>;
}
