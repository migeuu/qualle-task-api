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
exports.CommentsResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const comment_entity_1 = require("./domain/comment.entity");
const comment_subscription_types_1 = require("./dto/comment-subscription.types");
const create_comment_input_1 = require("./dto/create-comment.input");
const add_comment_use_case_1 = require("./use-cases/add-comment.use-case");
const events_service_1 = require("../events/events.service");
const jwt_auth_guard_1 = require("../shared/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../shared/decorators/current-user.decorator");
let CommentsResolver = class CommentsResolver {
    addCommentUseCase;
    eventsService;
    constructor(addCommentUseCase, eventsService) {
        this.addCommentUseCase = addCommentUseCase;
        this.eventsService = eventsService;
    }
    async addComment(input, user) {
        return this.addCommentUseCase.execute(input, user.sub);
    }
    newComment(user) {
        return this.eventsService.filterNewComment(user.sub);
    }
};
exports.CommentsResolver = CommentsResolver;
__decorate([
    (0, graphql_1.Mutation)(() => comment_entity_1.Comment),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, graphql_1.Args)('input')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_comment_input_1.CreateCommentInput, Object]),
    __metadata("design:returntype", Promise)
], CommentsResolver.prototype, "addComment", null);
__decorate([
    (0, graphql_1.Subscription)(() => comment_subscription_types_1.NewCommentPayload),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CommentsResolver.prototype, "newComment", null);
exports.CommentsResolver = CommentsResolver = __decorate([
    (0, graphql_1.Resolver)(() => comment_entity_1.Comment),
    __metadata("design:paramtypes", [add_comment_use_case_1.AddCommentUseCase,
        events_service_1.EventsService])
], CommentsResolver);
//# sourceMappingURL=comments.resolver.js.map