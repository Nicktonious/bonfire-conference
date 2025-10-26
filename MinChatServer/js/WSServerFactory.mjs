import { WebSocketServer } from 'ws';
import { createServer } from 'http';
import { ChatServer } from './RoomHandler.mjs';

class WebSocketServerFactory {
    #_httpServers = new Set();
    #_wsServers = new Set();
    constructor() {

    }
    /**
     * 
     * @returns {WebSocketServer}
     */
    CreateServer() {
        const wss = new WebSocketServer({ port:  8088 });
        this.#_wsServers.add(wss);
        return wss;
    }

    handleRequest(req, res) {
        // Basic HTTP routing
        if (req.url === '/health' && req.method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ status: 'ok' }));
            return;
        }

        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
    }

    Start(port = 3000) {
        this.server.listen(port, () => {
            console.log(`Server started on port ${port}`);
            console.log(`WebSocket endpoint: ws://localhost:${port}`);
            console.log(`Health check: http://localhost:${port}/health`);
        });
    }
}

export { WebSocketServerFactory }