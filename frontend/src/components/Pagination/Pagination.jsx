import "./Pagination.css";

function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;

  const items = [];
  for (let i = 1; i <= pages; i++) items.push(i);

  return (
    <div className="pagination">
      {items.map((p) => (
        <button key={p} className={p === page ? "active" : ""} onClick={() => onChange(p)}>{p}</button>
      ))}
    </div>
  );
}

export default Pagination;
