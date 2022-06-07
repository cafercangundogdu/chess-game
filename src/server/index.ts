import express from "express";
import http from "http";
import { Server } from "socket.io";
import { initGame } from "./game";
import cors from "cors";
const app = express();

app.use(cors());

/*
interface ServerToClientEvents {
  noArg: () => void;
  basicEmit: (a: number, b: string, c: Buffer) => void;
  withAck: (d: string, callback: (e: number) => void) => void;
}

interface ClientToServerEvents {
  hello: () => void;
}

interface InterServerEvents {
  ping: () => void;
}

interface SocketData {
  name: string;
  age: number;
}
*/

const server = http.createServer(app);
const io: Server = new Server(server, { cors: { origin: "*" } }); //<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>

io.on("connection", (client) => {
  initGame(io, client);
});

server.listen(process.env.PORT || 3002);
