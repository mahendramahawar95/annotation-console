/* eslint-disable @typescript-eslint/no-explicit-any */
import { selectVisibleTasks } from "@repo/store";
import { TaskStatus, TaskType } from "@repo/types";

describe("selectVisibleTasks", () => {
  it("filters by status", () => {
    const state: any = {
      tasks: {
        ids: ["1", "2"],
        entities: {
          "1": {
            id: "1",
            title: "Task One",
            type: TaskType.Image,
            status: TaskStatus.Done,
            annotationCount: 2,
            updatedAt: 100,
            assignee: null,
            meta: {},
          },
          "2": {
            id: "2",
            title: "Task Two",
            type: TaskType.Audio,
            status: TaskStatus.Todo,
            annotationCount: 1,
            updatedAt: 200,
            assignee: null,
            meta: {},
          },
        },
        loading: false,
        error: null,
        stale: false,
        total: 2,
        selectedTaskId: null,
        filters: {
          search: "",
          status: TaskStatus.Done,
          type: "all",
          page: 1,
          pageSize: 20,
          sortBy: "updatedAt",
          sortOrder: "desc",
        },
      },
    };

    const result = selectVisibleTasks(state);

    expect(result).toHaveLength(1);
    expect(result[0]!.title).toBe("Task One");
  });
});
