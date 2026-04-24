import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";
import type { TodoType } from "../types";
import CustomErrorCard from "./CustomErrorCard";
import CustomLoading from "./CustomLoading";
import TodoCard from "./TodoCard";
import { useDebounce } from "../hooks/useDebounce";
import CustomInput from "./CustomInput";
import { apiTodos } from "../constant";

const Todos = () => {
  const { data, status, error, retryFunction } = useFetch<TodoType[]>(apiTodos);

  if (status == "loading") return <CustomLoading />;

  if (status == "error")
    return <CustomErrorCard errorDetail={error!} retry={retryFunction} />;
  return <ListTodos data={data!} />;
};

export default Todos;

const ListTodos = ({ data }: { data: TodoType[] }) => {
  const [filter, setFilter] = useState<string>("");
  const [todoStatus, setTodoStatus] = useState<"All" | "Completed" | "Pending">(
    "All",
  );

  const debouncedFilter = useDebounce(filter, 500);
  const filterDataWithStatus = useMemo(() => {
    if (todoStatus == "Completed") {
      return data?.filter((todo) => todo.completed);
    }
    if (todoStatus == "Pending") {
      return data?.filter((todo) => todo.completed == false);
    }
    return data ?? [];
  }, [todoStatus, data]);
  // Use useMemo to filter data only when the debouncedQuery changes
  const filteredData = useMemo(() => {
    return filterDataWithStatus?.filter((todo) =>
      todo.title.toLowerCase().includes(debouncedFilter.toLowerCase()),
    );
  }, [debouncedFilter, filterDataWithStatus]);
  return (
    <div className="todos-container">
      <h2>Tasks</h2>
      <CustomInput onChange={(e) => setFilter(e.target.value)} />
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
      {filteredData?.map((todo) => (
        <TodoCard key={todo.id} todo={todo} />
      ))}
    </div>
  );
};
