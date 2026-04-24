import React from "react";

interface TodosStatusProp {
  todoStatus: string;
  setTodoStatus: React.Dispatch<
    React.SetStateAction<"All" | "Completed" | "Pending">
  >;
}

const TodosStatus = ({ todoStatus, setTodoStatus }: TodosStatusProp) => {
  return (
    <div className="status-todos">
      <div onClick={() => setTodoStatus("All")}>
        <input type="checkbox" checked={todoStatus == "All"} />
        All
      </div>
      <div onClick={() => setTodoStatus("Completed")}>
        <input type="checkbox" checked={todoStatus == "Completed"} />
        Completed
      </div>
      <div onClick={() => setTodoStatus("Pending")}>
        <input type="checkbox" checked={todoStatus == "Pending"} />
        Pending
      </div>
    </div>
  );
};

export default TodosStatus;
