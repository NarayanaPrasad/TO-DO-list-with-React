import { useState } from "react";

export default function TaskInput({ onAdd }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    onAdd(input);
    setInput("");
  };

  return (
    <div className="input-row">
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && handleAdd()}
        placeholder="add a new task..."
      />
      <button className="btn-add" onClick={handleAdd}>+ Add</button>
    </div>
  );
}