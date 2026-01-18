type Priority = "urgente" | "Moyenne" | "Basse";
type Todo = {
  id: number;
  title: string;
  priority: Priority;
};
type Props = {
  filter: Priority | "Tous";
  setFilter: (filter: Priority | "Tous") => void;
  todos: Todo[];
  name: Priority | "Tous";
};  
const BoutonFilter = ({filter, setFilter, todos, name} : Props) => {
  return (
    <button className={`btn btn-soft ${filter === name ? "btn-primary" : ""}`} onClick={()=> setFilter(name)} >{name} ({name === "Tous" ? todos.length : todos.filter((todo) => todo.priority === name).length})</button>

  )
}

export default BoutonFilter