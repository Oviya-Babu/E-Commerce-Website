import "./Skeleton.css";

function SkeletonCard() {
  return (
    <article className="skeleton-card">
      <div className="skeleton-image" />
      <div className="skeleton-body">
        <div className="skeleton-line short" />
        <div className="skeleton-line" />
        <div className="skeleton-row">
          <div className="skeleton-chip" />
          <div className="skeleton-chip small" />
        </div>
      </div>
    </article>
  );
}

export default SkeletonCard;
