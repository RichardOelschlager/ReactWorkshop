import React from "react";

export default function DateInput({ label = "Due date", value, onChange }) {
  return (
    <div className="col-md-3">
      <label className="form-label mb-1">{label}</label>
      <div className="position-relative">
        <input
          type="date"
          className="form-control form-control-sm rounded-3 pe-5"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <i
          className="bi bi-calendar2 position-absolute top-50 end-0 translate-middle-y me-2 text-secondary"
          style={{ pointerEvents: "none" }}
        />
      </div>
    </div>
  );
}
