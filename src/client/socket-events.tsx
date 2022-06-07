import React, { createContext, useContext } from "react";
import { SocketContext } from "./socket";

export const SocketEventContext = createContext({
  createNewGame: [],
});

export const SocketEvents = () => {
  const socketContext = useContext(SocketContext);
  socketContext.socket.on("createNewGame", () => {
    /*for(const f of ) {

      }*/
  });
};
