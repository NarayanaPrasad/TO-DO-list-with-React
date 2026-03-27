export default function Footer({ completedCount, total, onClear }) {
  if (total === 0) return null;

  return (
    <div className="footer-stats">
      <span>{completedCount} / {total} completed</span>
      {completedCount > 0 && (
        <button className="clear-btn" onClick={onClear}>clear completed</button>
      )}
    </div>
  );
}