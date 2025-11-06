import React from "react";

export default function TopSearch({ value, onChange }) {
  return (
    <div className="d-flex align-items-center justify-content-center">
      <div className="position-relative w-100" style={{ maxWidth: 520 }}>
        <input
          className="form-control input-like rounded-3 ps-5"
          placeholder="Search tasks..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <i className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-3" />
      </div>
    </div>
  );
}
