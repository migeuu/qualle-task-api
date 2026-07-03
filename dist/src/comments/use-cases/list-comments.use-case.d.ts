import { CommentRepository } from '../repositories/comment.repository';
import { Comment } from '../domain/comment.entity';
export declare class ListCommentsUseCase {
    private readonly commentRepository;
    constructor(commentRepository: CommentRepository);
    execute(taskId: string): Promise<Comment[]>;
}
