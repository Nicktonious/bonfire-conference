import { RoomHandler } from "./RoomHandler.mjs";
import { WSController } from "./Controller.mjs";
import { AppMessage } from "../../Common/WSChatMessages.mjs";
import { WebSocketServerFactory } from "./WSServerFactory.mjs";

const wss         = new WebSocketServerFactory().CreateServer();
const controller  = new WSController(wss);
const roomHandler = new RoomHandler(wss);

controller.on(AppMessage.TYPES.JOIN,   roomHandler.HandleJoin);
controller.on(AppMessage.TYPES.LEAVE,  roomHandler.HandleDisconnect);
controller.on(AppMessage.TYPES.MSG,    roomHandler.HandleChatMessage);

roomHandler.on(AppMessage.TYPES.MSG, msg => controller.SendSuccess(msg.clientId, msg));
roomHandler.on(AppMessage.TYPES.ERR, msg => controller.SendError(msg.clientId, msg));