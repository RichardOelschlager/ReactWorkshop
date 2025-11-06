import React from "react";

export default function PrioritySelect({
  label = "Priority",
  options = ["Normal", "Low", "High"],
  value,
  onChange,
}) {
  return (
    <div className="col-md-2">
      <label className="form-label mb-1">{label}</label>
      <div className="position-relative">
        <select
          className="form-select form-select-sm rounded-3 pe-5"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <i className="bi bi-chevron-down position-absolute top-50 end-0 translate-middle-y me-2 text-secondary" />
      </div>
    </div>
  );
}
