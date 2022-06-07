import React, { useContext, useState } from "react";
import { SocketContext } from "./socket";
import { GameLogin } from "./gamelogin";
import { CreateGame } from "./creategame";

export const GameLobi = (props) => {
  const socketState = useContext(SocketContext);

  return (
    <>
      {socketState.isAuthorized && <CreateGame />}
      {!socketState.isAuthorized && <GameLogin />}
    </>
  );
};
