"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const typeorm_1 = require("@nestjs/typeorm");
const user_entity_1 = require("./domain/user.entity");
const user_repository_1 = require("./repositories/user.repository");
const register_use_case_1 = require("./use-cases/register.use-case");
const login_use_case_1 = require("./use-cases/login.use-case");
const get_profile_use_case_1 = require("./use-cases/get-profile.use-case");
const auth_resolver_1 = require("./auth.resolver");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Module)({
        imports: [
            passport_1.PassportModule,
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET || 'dev-secret',
                signOptions: { expiresIn: '1d' },
            }),
            typeorm_1.TypeOrmModule.forFeature([user_entity_1.User]),
        ],
        providers: [
            user_repository_1.UserRepository,
            register_use_case_1.RegisterUseCase,
            login_use_case_1.LoginUseCase,
            get_profile_use_case_1.GetProfileUseCase,
            auth_resolver_1.AuthResolver,
        ],
        exports: [user_repository_1.UserRepository, jwt_1.JwtModule],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map