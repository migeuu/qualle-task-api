import { Comment } from './domain/comment.entity';
import { CreateCommentInput } from './dto/create-comment.input';
import { AddCommentUseCase } from './use-cases/add-comment.use-case';
import { EventsService } from '../events/events.service';
export declare class CommentsResolver {
    private readonly addCommentUseCase;
    private readonly eventsService;
    constructor(addCommentUseCase: AddCommentUseCase, eventsService: EventsService);
    addComment(input: CreateCommentInput, user: {
        sub: string;
    }): Promise<Comment>;
    newComment(user: {
        sub: string;
    }): AsyncGenerator<{
        newComment: Comment;
    }, void, unknown>;
}
