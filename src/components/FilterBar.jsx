const FILTERS = ["All", "Pending", "Completed"];

export default function FilterBar({ filter, setFilter }) {
  return (
    <div className="filters">
      {FILTERS.map(f => (
        <button
          key={f}
          className={`filter-btn ${filter === f ? "active" : ""}`}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}