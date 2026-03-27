import "./index.css";
import useTasks from "./hooks/useTasks";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

export default function App() {
  const { tasks, filtered, filter, setFilter, addTask, toggleTask, deleteTask, clearCompleted, completedCount } = useTasks();

  return (
    <div className="app">
      <Header />
      <div className="card">
        <TaskInput onAdd={addTask} />
        <FilterBar filter={filter} setFilter={setFilter} />
        <TaskList tasks={filtered} onToggle={toggleTask} onDelete={deleteTask} />
        <Footer completedCount={completedCount} total={tasks.length} onClear={clearCompleted} />
      </div>
    </div>
  );
}