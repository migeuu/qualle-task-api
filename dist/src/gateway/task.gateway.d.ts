import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
interface AuthenticatedSocket extends Socket {
    userId?: string;
}
export declare class TaskGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private jwtService;
    server: Server;
    constructor(jwtService: JwtService);
    handleConnection(client: AuthenticatedSocket): Promise<void>;
    handleDisconnect(client: AuthenticatedSocket): void;
    handlePing(client: AuthenticatedSocket, data: unknown): {
        event: string;
        data: unknown;
        userId: string | undefined;
    };
    handleTaskUpdated(payload: {
        task: unknown;
        userIds: string[];
    }): void;
    handleTaskAssigned(payload: {
        task: unknown;
        userIds: string[];
    }): void;
    handleNewComment(payload: {
        comment: unknown;
        userIds: string[];
    }): void;
    handleNotification(payload: {
        userId: string;
        message: string;
    }): void;
}
export {};
