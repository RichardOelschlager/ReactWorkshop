import React from "react";

export default function FooterSummary({
  total = 0,
  completed = 0,
  onClearCompleted,
  onSelectAll,
}) {
  return (
    <div className="card-footer d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-md-between gap-2">
      <small className="text-secondary">
        {total} items • {completed} completed
      </small>
      <div className="d-inline-flex gap-2">
        <button className="btn btn-sm btn-outline-secondary rounded-3" onClick={onClearCompleted}>
          Clear completed
        </button>
        <button className="btn btn-sm btn-outline-secondary rounded-3" onClick={onSelectAll}>
          Select all
        </button>
      </div>
    </div>
  );
}
