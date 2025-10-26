import { v4 as uuidv4 } from 'uuid';
import { WebSocketServer } from './WSServerFactory.mjs';
import RoomChat from './RoomChat.mjs';
import { WebSocket } from 'ws';
import { ClientRequest } from 'node:http';
import { AppMessage, ChatMessage, Request } from '../../Common/WSChatMessages.mjs';
import { ChatClient, Room } from './Room.mjs';
import { EventEmitter } from 'node:stream';
/**
 * @typedef TypeAppMsg
 * @property {string} com
 * @property {Object} args  
 */

class RoomHandler extends EventEmitter {
    constructor(ws) {
        super();
        /*** @type {WebSocketServer} */
        this.ws = ws;
        /** @type {Map<string, Room>} */
        this.rooms = new Map();

        this.chatMsgBus = new EventEmitter();
    }

    /**
     * 
     * @param {ChatMessage} msg 
     * @returns 
     */
    HandleJoin(msg) {
        const { clientId } = msg;
        const { roomId } = msg.args;
        if (msg.args.createNew) {

            let user = new ChatClient({ clientId, roomId,  });
            room = new Room({ accessKey: roomId, creator: user });
            this.rooms.set(roomId, room);
        }

        /** @type {Room}*/
        let room = this.rooms.get(roomId);

        if (!room.findClient(clientId)) {
            let user = new ChatClient({ clientId, roomId });

            room.addClient(user);
        } else {
            // TODO
        }

        this.SendSuccess('joinRoom', { userId: clientId, roomId });
    }
    /**
     * 
     * @param {ChatMessage} msg 
     * @returns 
     */
    HandleChatMessage(msg) {
        const { clientId, args: { roomId, username, text } } = msg.args;

        const room = this.rooms.get(roomId);
        if (!room) return;
        let chatMsg = new ChatMessage({ clientId, data: text, type: ChatMessage.TYPES.MSG });

        room.broadcast(chatMsg);
    }

    /**
     * 
     * @param {ChatMessage} msg 
     * @returns 
     */
    HandleDisconnect(msg) {
        const { clientId } = msg;
        const findRoom = clientId => {
            for (let room of this.rooms.values()) {
                if (room.clients.has(clientId)) return room;
            }

            return null;
        }

        let room = findRoom(clientId);
        room?.removeClient(clientId);

        if (room.clients.size === 0) {
            this.rooms.delete(room.id);

        } else {

            room?.broadcast(new AppMessage({
                type: ChatMessage.TYPES.LEAVE,
                clientId,
                args: {
                    text: `User ${clientId} left the room`
                }
            }));
        }
    }

    GetChatStream() {
        return this.chatMsgBus;
    }


    SendSuccess(clientId, args) {
        this.emit(AppMessage.TYPES.MSG, new AppMessage({
            type: AppMessage.TYPES.MSG,
            clientId,
            success: true,
            args
        }));
    }

    SendError(clientId, args) {
        this.emit(AppMessage.TYPES.ERR, new AppMessage({
            type: AppMessage.TYPES.ERR,
            clientId,
            success: false,
            args
        }));
    }
}

export { RoomHandler }