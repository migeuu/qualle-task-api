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
exports.AuthResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const user_entity_1 = require("./domain/user.entity");
const register_input_1 = require("./dto/register.input");
const login_input_1 = require("./dto/login.input");
const auth_payload_type_1 = require("./dto/auth-payload.type");
const register_use_case_1 = require("./use-cases/register.use-case");
const login_use_case_1 = require("./use-cases/login.use-case");
const get_profile_use_case_1 = require("./use-cases/get-profile.use-case");
const jwt_auth_guard_1 = require("../shared/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../shared/decorators/current-user.decorator");
const public_decorator_1 = require("../shared/decorators/public.decorator");
let AuthResolver = class AuthResolver {
    registerUseCase;
    loginUseCase;
    getProfileUseCase;
    constructor(registerUseCase, loginUseCase, getProfileUseCase) {
        this.registerUseCase = registerUseCase;
        this.loginUseCase = loginUseCase;
        this.getProfileUseCase = getProfileUseCase;
    }
    async register(input) {
        return this.registerUseCase.execute(input);
    }
    async login(input) {
        return this.loginUseCase.execute(input);
    }
    async me(user) {
        return this.getProfileUseCase.execute(user.sub);
    }
};
exports.AuthResolver = AuthResolver;
__decorate([
    (0, graphql_1.Mutation)(() => auth_payload_type_1.AuthPayload),
    (0, public_decorator_1.Public)(),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [register_input_1.RegisterInput]),
    __metadata("design:returntype", Promise)
], AuthResolver.prototype, "register", null);
__decorate([
    (0, graphql_1.Mutation)(() => auth_payload_type_1.AuthPayload),
    (0, public_decorator_1.Public)(),
    __param(0, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [login_input_1.LoginInput]),
    __metadata("design:returntype", Promise)
], AuthResolver.prototype, "login", null);
__decorate([
    (0, graphql_1.Query)(() => user_entity_1.User),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthResolver.prototype, "me", null);
exports.AuthResolver = AuthResolver = __decorate([
    (0, graphql_1.Resolver)(),
    __metadata("design:paramtypes", [register_use_case_1.RegisterUseCase,
        login_use_case_1.LoginUseCase,
        get_profile_use_case_1.GetProfileUseCase])
], AuthResolver);
//# sourceMappingURL=auth.resolver.js.map