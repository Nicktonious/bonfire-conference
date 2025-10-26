// import { v4 as uuidv4 } from 'uuid';
const uuidv4 = window.crypto.randomUUID;

/**
 * Клиент для работы с чат-комнатой
 * @implements {RoomChatClient}
 */
class RoomChatClient {
    /**
     * @param {Object} dependencies - Зависимости клиента
     * @param {WebSocketConnection} dependencies.connection - WebSocket соединение
     * @param {function(string, any): void} dependencies.sendMessage - Функция отправки сообщений
     * @param {Logger} [dependencies.logger] - Логгер
     */
    constructor(dependencies) {
        this.connection = dependencies.connection;
        this.sendMessage = dependencies.sendMessage;
        this.logger = dependencies.logger || console;
        
        /** @type {User|null} */
        this.currentUser = null;
        /** @type {string|null} */
        this.currentRoomId = null;
        
        this.setupMessageHandlers();
    }

    /**
     * Настройка обработчиков входящих сообщений
     * @private
     */
    setupMessageHandlers() {
        this.connection.on('message', (data) => {
            try {
                const message = JSON.parse(data);
                this.handleIncomingMessage(message);
            } catch (error) {
                this.logger.error('Failed to parse message:', error);
            }
        });
    }

    /**
     * Обработка входящих сообщений
     * @param {Object} message - Входящее сообщение
     * @private
     */
    handleIncomingMessage(message) {
        switch (message.type) {
            case 'user_message':
                this.handleChatMessage(message);
                break;
            case 'user_joined':
                this.handleUserJoined(message);
                break;
            case 'user_left':
                this.handleUserLeft(message);
                break;
            case 'error':
                this.handleError(message);
                break;
        }
    }

    /**
     * Обработка сообщения чата
     * @param {Object} message - Сообщение чата
     * @private
     */
    handleChatMessage(message) {
        if (this.onMessage) {
            this.onMessage(message.data);
        }
    }

    /**
     * Обработка подключения пользователя
     * @param {Object} message - Сообщение о подключении
     * @private
     */
    handleUserJoined(message) {
        if (this.onUserJoined) {
            this.onUserJoined(message.data);
        }
    }

    /**
     * Обработка отключения пользователя
     * @param {Object} message - Сообщение об отключении
     * @private
     */
    handleUserLeft(message) {
        if (this.onUserLeft) {
            this.onUserLeft(message.data);
        }
    }

    /**
     * Обработка ошибок
     * @param {Object} message - Сообщение об ошибке
     * @private
     */
    handleError(message) {
        if (this.onError) {
            this.onError(message.data);
        }
    }

    /**
     * Подключение к комнате
     * @param {string} roomId - ID комнаты
     * @param {User} user - Данные пользователя
     * @returns {Promise<boolean>}
     */
    async joinRoom(roomId, user) {
        this.currentUser = user;
        this.currentRoomId = roomId;

        try {
            this.sendMessage('join_room', {
                roomId,
                user: {
                    id: user.id,
                    username: user.username,
                    ip: this.connection.getRemoteAddress?.(),
                    userAgent: this.connection.headers['user-agent']
                }
            });
            
            return true;
        } catch (error) {
            this.logger.error('Failed to join room:', error);
            return false;
        }
    }

    /**
     * Отправка сообщения в комнату
     * @param {string} text - Текст сообщения
     * @returns {Promise<boolean>}
     */
    async sendMessageToRoom(text) {
        if (!this.currentRoomId || !this.currentUser) {
            throw new Error('Not connected to any room');
        }

        try {
            const message = {
                id: uuidv4(),
                text,
                timestamp: Date.now(),
                user: this.currentUser,
                type: 'user'
            };

            this.sendMessage('user_message', {
                roomId: this.currentRoomId,
                message
            });

            return true;
        } catch (error) {
            this.logger.error('Failed to send message:', error);
            return false;
        }
    }

    /**
     * Покидание комнаты
     * @returns {Promise<boolean>}
     */
    async leaveRoom() {
        if (!this.currentRoomId || !this.currentUser) {
            return true;
        }

        try {
            this.sendMessage('leave_room', {
                
                roomId: this.currentRoomId,
                userId: this.currentUser.id
            });

            this.currentRoomId = null;
            return true;
        } catch (error) {
            this.logger.error('Failed to leave room:', error);
            return false;
        }
    }

    /**
     * Колбек при получении сообщения
     * @type {function(ChatMessage): void}
     */
    onMessage = null;

    /**
     * Колбек при подключении пользователя
     * @type {function(User): void}
     */
    onUserJoined = null;

    /**
     * Колбек при отключении пользователя
     * @type {function(User): void}
     */
    onUserLeft = null;

    /**
     * Callback при ошибке
     * @type {function(string): void}
     */
    onError = null;
}

export { RoomChatClient };