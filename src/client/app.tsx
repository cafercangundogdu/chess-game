import React from "react";
import "./app.scss";
import { BrowserRouter } from "react-router-dom";
import { GameLobi } from "./gamelobi";
import { SocketContextProvider } from "./socket";

export function App() {
  return (
    <SocketContextProvider>
      <BrowserRouter>
        <GameLobi />
      </BrowserRouter>
    </SocketContextProvider>
  );
}
