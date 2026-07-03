import { Repository } from 'typeorm';
import { Comment } from '../domain/comment.entity';
export declare class CommentRepository {
    private readonly repo;
    constructor(repo: Repository<Comment>);
    findById(id: string): Promise<Comment | null>;
    findByTaskId(taskId: string): Promise<Comment[]>;
    create(data: Partial<Comment>): Promise<Comment>;
}
