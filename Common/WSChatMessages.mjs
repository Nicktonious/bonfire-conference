const MSG_TYPES = {
    JOIN: 'join_room',
    LEAVE: 'leave_room',
    MSG: 'chat_message',
    ERR: 'error'
} 

/**
 * @class
 */
class AppMessage {
    constructor({ clientId, type, args }) {
        this.clientId = clientId;
        this.type = type;
        this.args = args;
    }
    /**
     * @returns {MSG_TYPES}
     */
    static get TYPES() {
        return MSG_TYPES;
    }
}

export { AppMessage }