import { v4 as uuidv4 } from 'uuid';
import { ChatMessage } from '../../Common/WSChatMessages.mjs';
/**
 * @typedef {Object} UserData
 * @property {string} id Уникальный ID пользователя (из localStorage клиента)
 * @property {string} username Выбранный никнейм
 * @property {string} ip IP-адрес пользователя
 * @property {string} userAgent Информация о браузере пользователя
 * @property {string} [currentRoomId] ID комнаты, в которой находится пользователь
 */

/**
 * Класс для представления пользователя в системе
 */

// constructor({ ip, userAgent, userId, username }) {

class ChatClient {
    constructor ({ connection, ip, username, userAgent, roomId }) {
        this.id = uuidv4();
        this.username = username;
        this.ip = ip;
        // this.userAgent = userAgent;
        this.roomId = roomId;
        this.connection = connection;

        this.logger = console;
    }

    toString() {
        return JSON.stringify({ id, username: this.username, userAgent: this.userAgent, roomId: this.roomId });
    }
    send() {
        this.connection.send
        
    }
}
/**
 * @typedef {Object} RoomInfo
 * @property {string} id ID комнаты
 * @property {string} name Название комнаты
 * @property {string} creatorId ID создателя комнаты
 * @property {Object.<string, ChatClient>} users Объект с пользователями в комнате (key = user.id)
 */

/**
 * Класс для представления комнаты
 */
class Room {
    /**
     * Создает экземпляр комнаты
     * @param {string} id ID комнаты
     * @param {string} name Название комнаты
     * @param {import('./User.mjs').User} creator Объект создателя
     */
    constructor({ accessKey, creator }) {
        this.id = uuidv4();
        this.accessKey = accessKey;
        this.creatorId = creator.id;
        /** @type {Map.<string, ChatClient>} */
        this.clients = new Map();
        this.addClient(creator);
    }

    findClient(userId) {
        return this.clients.get(userId);
    }

    /**
     * Добавляет пользователя в комнату
     * @param {ChatClient} user Объект пользователя
     */
    addClient(user) {
        if (!user instanceof ChatClient) return false;

        user.send = (...args) => this.SendSuccess(clientId, ...args);
        user.error = (...args) => this.SendError(clientId, ...args);
        this.clients.add(user.id, user);
        user.roomId = this.id;
    }

    /**
     * Удаляет пользователя из комнаты
     * @param {string} userId ID пользователя
     */
    removeClient(userId) {
        if (this.clients[userId]) {
            this.clients[userId] = null;
            delete this.clients[userId];
        }
    }

    /**
     * 
     * @param {ChatMessage} msg 
     * @param {bool} excludeSender 
     */
    broadcast(msg, excludeSender) {
        this.clients.forEach(user => {
            if (!excludeSender || user.id != msg.clientId) user.send(msg);
        });
    }

    /**
     * Сериализует объект комнаты для отправки клиенту
     * @returns {RoomInfo} Информация о комнате
     */
    toString() {
        return JSON.toString({
            id: this.id,
            creatorId: this.creatorId,
            users: Object.values(this.clients).map(user => user.toString()),
        });
    }
}

export { ChatClient, Room }