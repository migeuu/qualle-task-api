import { EventEmitter2 } from '@nestjs/event-emitter';
import { PubSub } from 'graphql-subscriptions';
import { Task } from '../tasks/domain/task.entity';
import { Comment } from '../comments/domain/comment.entity';
export declare const EVENTS: {
    readonly TASK_UPDATED: "task.updated";
    readonly TASK_ASSIGNED: "task.assigned";
    readonly NEW_COMMENT: "task.newComment";
    readonly NOTIFICATION: "notification";
};
export declare class EventsService {
    private eventEmitter;
    private pubSub;
    constructor(eventEmitter: EventEmitter2, pubSub: PubSub);
    taskUpdated(task: Task): void;
    taskAssigned(task: Task, assignedUserId: string): void;
    newComment(comment: Comment): void;
    filterTaskUpdated(userId: string): AsyncGenerator<{
        taskUpdated: Task;
    }, void, unknown>;
    filterTaskAssigned(userId: string): AsyncGenerator<{
        taskAssigned: Task;
    }, void, unknown>;
    filterNewComment(userId: string): AsyncGenerator<{
        newComment: Comment;
    }, void, unknown>;
    private getRelevantUserIds;
}
