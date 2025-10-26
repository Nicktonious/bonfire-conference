import { RoomChatClient } from './RoomChatClient.mjs';
import { AppMessage } from '../../Common/WSChatMessages.mjs';

class WSClient {
    #ws = null;
    constructor() {
        // this.chatClient = new RoomChatClient({ connection: this.ws, sendMessage: this.ws.send })
    }

    async Connect(hostname = 'ws://localhost:3000') {
        this.ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            console.log('Received:', data);
        };
        this.onmessage = this.ws.onmessage.bind(this.ws)

        return new Promise((res, rej) => {
            this.ws = new WebSocket(hostname);
            ws.onopen = () => {
                res(this);
            };
            ws.onerror(rej);
        })

    }
    JoinRoom({ username, roomId }) {
        this.ws.send(JSON.stringify({
            type: AppMessage.TYPES.JOIN,
            arg: {
                username: 'TestUser',
                roomId
            }
        }));
    }
    CreateRoom() {
        this.ws.send(JSON.stringify({
            com: AppMessage.TYPES.JOIN,
            arg: {
                createNew: true,
                /*roomName: 'My Room'*/
            }
        }));
    }
    SendMessage({ text, roomId }) {
        this.ws.send(JSON.stringify({
            type: AppMessage.TYPES.MSG,
            arg: {
                text, roomId
            }
        }));
    }
}

export { WSClient }