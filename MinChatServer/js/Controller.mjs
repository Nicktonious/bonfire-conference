import { v4 as uuidv4 } from 'uuid';
import { User, Room } from './Room.mjs';
import { WebSocketServer } from './WSServerFactory.mjs';
import RoomChat from './RoomChat.mjs';
import { WebSocket } from 'ws';
import { ClientRequest, request } from 'node:http';
import EventEmitter from 'node:events';
import { AppMessage } from '../../Common/WSChatMessages.mjs';
/**
 * @typedef TypeAppMsg
 * @property {string} com
 * @property {Object} args  
 */

class WSController extends EventEmitter {
    constructor(wss) {
        super();
        /*** @type {Map<string, WebSocketServer>} */
        this.connections = new Map();

        this.Observe(wss);

    }
    /**
     * @method
     * @param {WebSocketServer} observable 
     */
    Observe(wss) {
        /**
         * 
         * @param {WebSocket} ws 
         * @param {ClientRequest} request 
         */
        const onRequest = (ws, request) => {
            const clientId = uuidv4();
            // const clientKey = request.headers['sec-webSocket-key'];
            this.connections.set(clientId, ws);
            console.log('Client connected:', request.socket.remoteAddress);

            ws.on('message', (message) => {
                /** @type {TypeAppMsg} */
                try {
                    // const { clientId, type, args }
                    let msgArgs = JSON.parse(message.toString());
                    let req = new AppMessage(msgArgs);
                    this.emit(req.com, req);

                } catch (e) {
                    this.emit('failed-req', message);
                }
            });

            ws.on('close', () => {
                this.connections.delete(clientId);
                this.emit(AppMessage.TYPES.LEAVE, new AppMessage({ clientId, type: AppMessage.TYPES.LEAVE }));
                console.log('Client disconnected:', request.socket.remoteAddress);
            });

            ws.on('error', (error) => {
                console.error('WebSocket error:', error);
            });
        };

        wss.on('connection', onRequest.bind(this));
    }

    SendSuccess(clientId, appMsg) {
        this.connections
            .get(clientId)
            ?.send(JSON.stringify(appMsg));
    }

    SendError(message) {
        return
        // TODO
        this.ws.send(JSON.stringify({
            com: 'error',
            success: false,
            error: message
        }));
    }
}

export { WSController }