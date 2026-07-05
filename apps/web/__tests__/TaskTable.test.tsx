import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import TaskTable from "@/components/tasks/TaskTable";

import { TaskStatus, TaskType } from "@repo/types";

describe("TaskTable", () => {
  it("renders task information", () => {
    render(
      <TaskTable
        loading={false}
        selectedTaskId={null}
        onSelect={jest.fn()}
        tasks={[
          {
            id: "1",
            title: "Image Task",
            type: TaskType.Image,
            status: TaskStatus.Done,
            assignee: {
              id: "u1",
              name: "John",
            },
            annotationCount: 5,
            updatedAt: Date.now(),
            meta: {},
          },
        ]}
      />,
    );

    expect(screen.getByText("Image Task")).toBeInTheDocument();
    expect(screen.getByText("Image")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    expect(screen.getByText("John")).toBeInTheDocument();
  });

  it("calls onSelect when row is clicked", async () => {
    const user = userEvent.setup();

    const onSelect = jest.fn();

    render(
      <TaskTable
        loading={false}
        selectedTaskId={null}
        onSelect={onSelect}
        tasks={[
          {
            id: "1",
            title: "Image Task",
            type: TaskType.Image,
            status: TaskStatus.Done,
            assignee: null,
            annotationCount: 2,
            updatedAt: Date.now(),
            meta: {},
          },
        ]}
      />,
    );

    await user.click(screen.getByText("Image Task"));

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("shows empty state", () => {
    render(
      <TaskTable
        loading={false}
        selectedTaskId={null}
        onSelect={jest.fn()}
        tasks={[]}
      />,
    );

    expect(screen.getByText("No tasks found.")).toBeInTheDocument();
  });
});
