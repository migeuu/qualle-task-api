import { CommentRepository } from '../repositories/comment.repository';
import { TaskRepository } from '../../tasks/repositories/task.repository';
import { UserRepository } from '../../auth/repositories/user.repository';
import { EventsService } from '../../events/events.service';
import { Comment } from '../domain/comment.entity';
import { CreateCommentInput } from '../dto/create-comment.input';
export declare class AddCommentUseCase {
    private readonly commentRepository;
    private readonly taskRepository;
    private readonly userRepository;
    private readonly eventsService;
    constructor(commentRepository: CommentRepository, taskRepository: TaskRepository, userRepository: UserRepository, eventsService: EventsService);
    execute(input: CreateCommentInput, userId: string): Promise<Comment>;
}
