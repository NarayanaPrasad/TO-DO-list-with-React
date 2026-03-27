export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.done ? "done" : ""}`}>
      <button className="check-btn" onClick={() => onToggle(task.id)}>✓</button>
      <span className="task-text">{task.text}</span>
      <button className="del-btn" onClick={() => onDelete(task.id)}>×</button>
    </div>
  );
}