/**
 * Here is where we should register event listeners and emitters.
 */

import { Socket, Server } from "socket.io";

let io: Server;
let gameSocket: Socket;
// gamesInSession stores an array of all active socket connections
let gamesSessions = [];

export function initGame(socketio: Server, socket: Socket) {
  if (gamesSessions.includes(socket)) {
    console.error("User already connected!");
    return;
  }

  console.log("connected client: ", socket.id);

  io = socketio;
  gameSocket = socket;

  gamesSessions.push(gameSocket);

  gameSocket.on("disconnect", onDisconnect);
  gameSocket.on("login", login);
  // Sends new move to the other socket session in the same room.
  gameSocket.on("new move", newMove);
  // User joins gameRoom after going to a URL with '/game/:gameId'
  gameSocket.on("playerJoinGame", playerJoinsGame);
}

function playerJoinsGame({ gameId, username }) {
  // Look up the room ID in the Socket.IO manager object.
  var room = io.sockets.adapter.rooms[gameId];
  // console.log(room)

  // If the room exists...
  if (room === undefined) {
    this.emit("status", "This game session does not exist.");
    return;
  }

  if (room.length >= 2) {
    // Otherwise, send an error message back to the player.
    this.emit("status", "There are already 2 people playing in this room.");
    return;
  }

  // attach the socket id to the data object.
  const ownSocketId = this.id;

  // Join the room
  this.join(gameId);

  if (room.length === 2) {
    io.sockets.in(gameId).emit("start game", username);
  }

  // Emit an event notifying the clients that the player has joined the room.
  io.sockets.in(gameId).emit("playerJoinedRoom", {
    gameId,
    username,
    ownSocketId,
  });
}

function login(username, gameId) {
  this.emit("authorization", { gameId, username, serverSocketId: this.id });
  // creating room..
  this.join(gameId);
}

function newMove(move) {
  const gameId = move.gameId;
  io.to(gameId).emit("opponent move", move);
}

function onDisconnect() {
  var i = gamesSessions.indexOf(gameSocket);
  gamesSessions.splice(i, 1);
  console.log("disconnected client: ", gameSocket.id);
}
