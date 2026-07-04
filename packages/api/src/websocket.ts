import { WebSocketEvent } from "@repo/types";

import { API_BASE } from "./client";

export function createTaskSocket(onMessage: (event: WebSocketEvent) => void) {
  const socket = new WebSocket(API_BASE.replace("http", "ws") + "/ws");

  socket.onmessage = (event) => {
    const data = JSON.parse(event.data);

    onMessage(data);
  };

  return socket;
}
