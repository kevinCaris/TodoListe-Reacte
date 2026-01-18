import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import BoutonFilter from "./BoutonFilter";
import { Construction } from "lucide-react";

type Priority = "urgente" | "Moyenne" | "Basse";
type Todo = {
  id: number;
  title: string;
  priority: Priority;
};
function App() {
  const [inputValue, setInputValue] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("Moyenne");
  const saveStorage = localStorage.getItem("todos");
  const initialTodos: Todo[] = saveStorage ? JSON.parse(saveStorage) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");
  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  const AddTodo = () => {
    if (inputValue.trim() === "") return;

    const newTodo: Todo = {
      id: Date.now(),
      title: inputValue,
      priority: priority,
    };

    const newTodos = [...todos, newTodo];
    setTodos(newTodos);
    setInputValue("");
    setPriority("Moyenne");
    console.log(newTodos);
  };
  let filteredTodos: Todo[] = [];

  if (filter === "Tous") {
    filteredTodos = todos;
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter);
  }

  // const urgentCount =todos.filter((todo) => todo.priority === "urgente").length ;
  // const moyenneCount =todos.filter((todo) => todo.priority === "Moyenne").length ;
  // const basseCount =todos.filter((todo) => todo.priority === "Basse").length ;

  const handleDelete = (id: number) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  const finishedTodos = () => {
    const newTodos = todos.filter((todo) => !selectedTodos.has(todo.id));
    setTodos(newTodos);
    setSelectedTodos(new Set());
  }

  const onchange = (id: number) => {
    const newSelecterdTodos = new Set(selectedTodos);
    if (newSelecterdTodos.has(id)) {
      newSelecterdTodos.delete(id);
    } else {
      newSelecterdTodos.add(id);
    }
    setSelectedTodos(newSelecterdTodos);
  };
  return (
    <>
      <div className="flex justify-center gap-5 mt-30">
        <div className="w-2/3 flex flex-col gap-4 bg-base-300 p-5 rounded-2xl">
          <div className="flex gap-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="input w-full"
              placeholder="ajouter une tache"
            />
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="select w-full "
            >
              <option value="urgente">Urgente</option>
              <option value="Moyenne">Moyenne</option>
              <option value="Basse">Basse</option>
            </select>
            <button className="btn btn-primary" onClick={AddTodo}>
              Ajouter
            </button>
          </div>
          <div className="space-y-2 flex-1 h-fit">
            <div className="flex justify-between items-center gap-2 flex-wrap">
              <div className="flex flex-wrap gap-4">
                <BoutonFilter
                  filter={filter}
                  setFilter={setFilter}
                  todos={todos}
                  name="Tous"
                />
                <BoutonFilter
                  filter={filter}
                  setFilter={setFilter}
                  todos={todos}
                  name="urgente"
                />
                <BoutonFilter
                  filter={filter}
                  setFilter={setFilter}
                  todos={todos}
                  name="Moyenne"
                />
                <BoutonFilter
                  filter={filter}
                  setFilter={setFilter}
                  todos={todos}
                  name="Basse"
                />
              </div>
                <button className="btn btn-error btn-sm align-end" disabled={selectedTodos.size === 0} onClick={finishedTodos}>
                  Terminé ({selectedTodos.size})
                </button>
            </div>
          </div>
          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/20">
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onDelete={handleDelete}
                  onchange={onchange}
                  isSelected={selectedTodos.has(todo.id)}
                />
              ))}
            </ul>
          ) : (
            <div className="flex justify-center items-center flex-col p-5">
              <div>
                <Construction
                  strokeWidth={1}
                  className="w-40 h-40 text-primary"
                />
              </div>
              <p className="text-sm">
                Aucune tâche n'a été trouvée pour ce filtre
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
