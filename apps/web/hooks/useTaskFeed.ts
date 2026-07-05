"use client";

import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";

import { createTaskSocket, getTask } from "@repo/api";

import { selectTaskById, store, taskActions } from "@repo/store";

import { normalizeTaskStatus } from "@repo/api";

export default function useTaskFeed() {
  const dispatch = useDispatch();

  const reconnectTimer = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    let socket = connect();

    function connect() {
      const ws = createTaskSocket(async (event) => {
        switch (event.kind) {
          case "task.updated": {
            dispatch(
              taskActions.updateStatus({
                id: event.payload.id,

                status: normalizeTaskStatus(event.payload.status),

                updatedAt: event.payload.updatedAt,
              }),
            );

            /**
             * Task may not exist yet.
             */
            const state = store.getState();

            const exists = selectTaskById(state, event.payload.id);

            if (!exists) {
              const task = await getTask(event.payload.id).catch(() => null);

              if (task) {
                dispatch(taskActions.cacheTask(task));
              }
            }

            break;
          }

          case "task.assigned": {
            dispatch(
              taskActions.updateAssignee({
                id: event.payload.id,

                assignee: event.payload.assignee,
              }),
            );

            break;
          }

          case "annotation.created": {
            dispatch(taskActions.incrementAnnotation(event.payload.taskId));

            break;
          }
        }
      });

      ws.onclose = () => {
        reconnectTimer.current = setTimeout(() => {
          socket = connect();
        }, 3000);
      };

      return ws;
    }

    return () => {
      socket.close();

      if (reconnectTimer.current) {
        clearTimeout(reconnectTimer.current);
      }
    };
  }, [dispatch]);
}
