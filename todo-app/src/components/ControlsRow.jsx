import React from "react";

function FilterPills({ active, onChange, pills = ["All", "Active", "Completed"] }) {
  return (
    <div className="d-inline-flex gap-2">
      {pills.map((p) => (
        <button
          key={p}
          className={
            "btn btn-sm rounded-pill px-3 " +
            (p === active ? "btn-dark" : "btn-outline-secondary")
          }
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

function SearchBox({ value, onChange, placeholder = "Search tasks", width = 320 }) {
  return (
    <div className="ms-md-auto" style={{ width }}>
      <div className="position-relative">
        <input
          type="text"
          placeholder={placeholder}
          className="form-control form-control-sm rounded-3 ps-5"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-2 text-secondary" />
      </div>
    </div>
  );
}

export default function ControlsRow({ filter, setFilter, query, setQuery }) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-md-between gap-2 mt-3">
      <FilterPills active={filter} onChange={setFilter} />
      <SearchBox value={query} onChange={setQuery} />
    </div>
  );
}
