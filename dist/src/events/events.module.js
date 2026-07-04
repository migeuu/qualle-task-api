"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsModule = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const graphql_subscriptions_1 = require("graphql-subscriptions");
const events_service_1 = require("./events.service");
const notification_gateway_1 = require("./notification.gateway");
const pubSubProvider = {
    provide: 'PUB_SUB',
    useValue: new graphql_subscriptions_1.PubSub(),
};
let EventsModule = class EventsModule {
};
exports.EventsModule = EventsModule;
exports.EventsModule = EventsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            event_emitter_1.EventEmitterModule.forRoot({
                wildcard: false,
                delimiter: '.',
                newListener: false,
                removeListener: false,
                maxListeners: 10,
                verboseMemoryLeak: true,
            }),
        ],
        providers: [pubSubProvider, events_service_1.EventsService, notification_gateway_1.NotificationGateway],
        exports: [pubSubProvider, events_service_1.EventsService, notification_gateway_1.NotificationGateway],
    })
], EventsModule);
//# sourceMappingURL=events.module.js.map