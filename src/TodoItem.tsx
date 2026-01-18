import { Trash } from "lucide-react";

type Priority = "urgente" | "Moyenne" | "Basse";
type Todo = {
  id: number;
  title: string;
  priority: Priority;
};

type Props = {
  todo: Todo;
  onDelete?:(id:number) => void;
  onchange?:(id:number) => void;
  isSelected?: boolean;   
};
const TodoItem = ({ todo, onDelete, onchange, isSelected} : Props) => {
    
    return (
        <li key={todo.id} className="p-3">
            <div className="flex justify-between items-center">

            <div className="flex items-center gap-2">
                 <input type="checkbox" checked={isSelected}    className="checkbox checkbox-sm checkbox-primary" onChange={()=>onchange && onchange(todo.id)} />
                 <span className="text-lg">{todo.title}</span>
                 <div className={`badge badge-sm badge-soft ${todo.priority === "urgente" ? 'badge-error' : todo.priority === "Moyenne" ? 'badge-warning' : 'badge-success'}`}>{todo.priority}</div>
            </div>
            <button className="btn btn-sm btn-error btn-soft" onClick={() => onDelete && onDelete(todo.id)}>
                <Trash className="w-4 h-4" />
            </button>
            </div>
        </li>
    )
}
export default TodoItem;