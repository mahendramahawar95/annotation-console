import { normalizeTask } from "@repo/api";

describe("normalizeTask()", () => {
  it("should normalize backend response", () => {
    const raw = {
      id: "t1",
      title: "Task 1",
      type: "image",
      status: "InProgress",
      annotationCount: "12",
      updatedAt: "2025-01-01T00:00:00Z",
      assignee: null,
      meta: {},
    };

    const task = normalizeTask(raw);

    expect(task.id).toBe("t1");
    expect(task.annotationCount).toBe(12);
    expect(task.updatedAt).toEqual(expect.any(Number));
    expect(task.status).toBe("in_progress");
  });

  it("should convert unknown task type", () => {
    const raw = {
      id: "t2",
      title: "Unknown",
      type: "video",
      status: "todo",
      annotationCount: 0,
      updatedAt: Date.now(),
      assignee: null,
      meta: {},
    };

    const task = normalizeTask(raw);

    expect(task.type).toBe("unknown");
  });
});
