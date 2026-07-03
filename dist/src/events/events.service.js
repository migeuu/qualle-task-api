"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsService = exports.EVENTS = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const graphql_subscriptions_1 = require("graphql-subscriptions");
exports.EVENTS = {
    TASK_UPDATED: 'task.updated',
    TASK_ASSIGNED: 'task.assigned',
    NEW_COMMENT: 'task.newComment',
    NOTIFICATION: 'notification',
};
let EventsService = class EventsService {
    eventEmitter;
    pubSub;
    constructor(eventEmitter, pubSub) {
        this.eventEmitter = eventEmitter;
        this.pubSub = pubSub;
    }
    taskUpdated(task) {
        const payload = { taskUpdated: task };
        const relevantUsers = this.getRelevantUserIds(task);
        this.eventEmitter.emit(exports.EVENTS.TASK_UPDATED, { task, userIds: relevantUsers });
        this.pubSub.publish(exports.EVENTS.TASK_UPDATED, payload);
    }
    taskAssigned(task, assignedUserId) {
        const payload = { taskAssigned: task };
        this.eventEmitter.emit(exports.EVENTS.TASK_ASSIGNED, {
            task,
            userIds: [...this.getRelevantUserIds(task), assignedUserId],
        });
        this.pubSub.publish(exports.EVENTS.TASK_ASSIGNED, payload);
        this.eventEmitter.emit(exports.EVENTS.NOTIFICATION, {
            userId: assignedUserId,
            message: `You have been assigned to task "${task.title}"`,
        });
    }
    newComment(comment) {
        const payload = { newComment: comment };
        const task = comment.task;
        if (task) {
            const relevantUsers = this.getRelevantUserIds(task);
            this.eventEmitter.emit(exports.EVENTS.NEW_COMMENT, {
                comment,
                userIds: relevantUsers,
            });
            this.pubSub.publish(exports.EVENTS.NEW_COMMENT, payload);
            relevantUsers
                .filter((id) => id !== comment.authorId)
                .forEach((userId) => {
                this.eventEmitter.emit(exports.EVENTS.NOTIFICATION, {
                    userId,
                    message: `New comment on task "${task.title}"`,
                });
            });
        }
    }
    async *filterTaskUpdated(userId) {
        const iterator = this.pubSub.asyncIterableIterator(exports.EVENTS.TASK_UPDATED);
        while (true) {
            const result = await iterator.next();
            if (result.done)
                break;
            const task = result.value;
            const relevantUserIds = this.getRelevantUserIds(task);
            if (relevantUserIds.includes(userId)) {
                yield { taskUpdated: task };
            }
        }
    }
    async *filterTaskAssigned(userId) {
        const iterator = this.pubSub.asyncIterableIterator(exports.EVENTS.TASK_ASSIGNED);
        while (true) {
            const result = await iterator.next();
            if (result.done)
                break;
            const task = result.value;
            const relevantUserIds = this.getRelevantUserIds(task);
            if (relevantUserIds.includes(userId)) {
                yield { taskAssigned: task };
            }
        }
    }
    async *filterNewComment(userId) {
        const iterator = this.pubSub.asyncIterableIterator(exports.EVENTS.NEW_COMMENT);
        while (true) {
            const result = await iterator.next();
            if (result.done)
                break;
            const comment = result.value;
            if (comment?.task) {
                const relevantUserIds = this.getRelevantUserIds(comment.task);
                if (relevantUserIds.includes(userId)) {
                    yield { newComment: comment };
                }
            }
        }
    }
    getRelevantUserIds(task) {
        const ids = new Set();
        if (task.creatorId)
            ids.add(task.creatorId);
        if (task.assignees) {
            task.assignees.forEach((a) => ids.add(a.id));
        }
        return [...ids];
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)('PUB_SUB')),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        graphql_subscriptions_1.PubSub])
], EventsService);
//# sourceMappingURL=events.service.js.map