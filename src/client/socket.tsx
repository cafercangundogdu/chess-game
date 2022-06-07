import React, {
  createContext,
  useMemo,
  useState,
  useContext,
  useEffect,
} from "react";
import { Socket, io } from "socket.io-client";
import { v4 as uuidv4 } from "uuid";

type SocketManager = {
  socketHost: string;
  isAuthorized: boolean;
  gameId: string;
  ownSocketId: string;
  socket: Socket;
  username: string;
  login: (username: string) => void;
};

export const SocketContext = createContext<SocketManager>(null as any);

export function SocketContextProvider({ children }) {
  const [state, setState] = useState<SocketManager>({
    socketHost: "http://localhost:3002",
    isAuthorized: false,
    gameId: uuidv4(),
    ownSocketId: null,
    socket: null,
    username: "",
    login: (username) => {
      const socket = io(state.socketHost);
      setStateField("socket", socket);
      socket.emit("login", username, state.gameId);
    },
  });

  function setStateField(key: string, value: any) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  function initSocketEvents(socket: Socket) {
    socket.on("authorization", ({ gameId, username, ownSocketId }) => {
      setStateField("gameId", gameId);
      setStateField("ownSocketId", ownSocketId);
      setStateField("username", username);
      setStateField("isAuthorized", true);
      console.log(
        "A new game has been created! Username: " +
          username +
          ", Game id: " +
          gameId +
          " Own Socket id: " +
          ownSocketId
      );
    });
  }

  useEffect(() => {
    if (state.socket) {
      initSocketEvents(state.socket);
    }
  }, [state]);

  return <SocketContext.Provider children={children} value={state} />;
}

export function useSocket() {
  return useContext(SocketContext);
}

export function useLogin(): (username: string) => Promise<void> {
  const context = useSocket();
  return useMemo(() => context.login.bind(context), [context]);
}
