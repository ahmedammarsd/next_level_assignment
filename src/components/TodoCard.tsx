//import "./TodoCard.css";

import type { TodoType } from "../types";

interface TodoCardProps {
  todo: TodoType;
}

const TodoCard = ({ todo }: TodoCardProps) => {
  return (
    <div className={`todo-card ${todo.completed ? "is-completed" : ""}`}>
      <div className="todo-checkbox-wrapper">
        <input
          type="checkbox"
          checked={todo.completed}
          readOnly
          className="todo-checkbox"
        />
      </div>
      <div className="todo-info">
        <span className="todo-tag">Task #{todo.id}</span>
        <h3 className="todo-title">{todo.title}</h3>
      </div>
    </div>
  );
};

export default TodoCard;
