import React from "react";

export default function TitleInput({
  label = "Title",
  placeholder = "e.g. Buy groceries",
  value,
  onChange,
}) {
  return (
    <div className="col-md-6">
      <label className="form-label mb-1">{label}</label>
      <input
        type="text"
        className="form-control form-control-sm rounded-3"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
