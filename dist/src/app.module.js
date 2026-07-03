"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const graphql_1 = require("@nestjs/graphql");
const apollo_1 = require("@nestjs/apollo");
const jwt_1 = require("@nestjs/jwt");
const path_1 = require("path");
const auth_module_1 = require("./auth/auth.module");
const tasks_module_1 = require("./tasks/tasks.module");
const comments_module_1 = require("./comments/comments.module");
const events_module_1 = require("./events/events.module");
const gateway_module_1 = require("./gateway/gateway.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST || 'localhost',
                port: parseInt(process.env.DB_PORT || '5432', 10),
                username: process.env.DB_USERNAME || 'qualle',
                password: process.env.DB_PASSWORD || 'qualle123',
                database: process.env.DB_DATABASE || 'qualle_task_db',
                entities: [__dirname + '/**/*.entity{.ts,.js}'],
                synchronize: true,
                logging: false,
            }),
            graphql_1.GraphQLModule.forRoot({
                driver: apollo_1.ApolloDriver,
                autoSchemaFile: (0, path_1.join)(process.cwd(), 'src/schema.gql'),
                sortSchema: true,
                playground: false,
                context: ({ req }) => {
                    const authorization = req?.headers?.authorization ||
                        req?.headers?.Authorization ||
                        req?.connectionParams?.Authorization;
                    return { req, authorization };
                },
                subscriptions: {
                    'graphql-ws': {
                        onConnect: (ctx) => {
                            const authorization = ctx.connectionParams?.Authorization;
                            if (authorization) {
                                try {
                                    const jwtService = new jwt_1.JwtService({ secret: process.env.JWT_SECRET || 'dev-secret' });
                                    const payload = jwtService.verify(authorization.replace('Bearer ', ''));
                                    return { user: payload, authorization };
                                }
                                catch {
                                    throw new Error('Unauthorized');
                                }
                            }
                            return {};
                        },
                        onDisconnect: (_ctx, _code, _reason) => {
                            console.log('GraphQL WS disconnected');
                        },
                    },
                },
            }),
            events_module_1.EventsModule,
            gateway_module_1.GatewayModule,
            auth_module_1.AuthModule,
            tasks_module_1.TasksModule,
            comments_module_1.CommentsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map