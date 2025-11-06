import React from "react";

export default function AddButton({ children = "Add", onClick, disabled }) {
  return (
    <div className="col-md-1 d-grid">
      <button
        className="btn btn-dark btn-sm rounded-3 d-inline-flex align-items-center justify-content-center gap-2"
        onClick={onClick}
        disabled={disabled}
      >
        <i className="bi bi-plus-lg" /> {children}
      </button>
    </div>
  );
}
