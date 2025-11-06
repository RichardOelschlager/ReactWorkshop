import React from "react";

function TaskActions({ onDelete }) {
  return (
    <div className="d-inline-flex gap-2">
      <button
        className="btn btn-sm btn-outline-success rounded-3 d-inline-flex align-items-center gap-1"
        disabled
      >
        <i className="bi bi-pencil" /> Edit
      </button>
      <button
        className="btn btn-sm btn-outline-secondary rounded-3 d-inline-flex align-items-center gap-1"
        onClick={onDelete}
      >
        <i className="bi bi-trash" /> Delete
      </button>
    </div>
  );
}

function TaskRow({ title, due, priority = "Normal", completed = false, onToggle, onDelete }) {
  return (
    <li
      className={
        "list-group-item d-flex align-items-center gap-3 py-3 " +
        (completed ? "bg-body-tertiary" : "")
      }
    >
      <button
        className={
          "btn btn-sm rounded-circle d-grid p-0 " +
          (completed ? "btn-dark" : "btn-outline-secondary")
        }
        style={{ width: 22, height: 22, placeContent: "center" }}
        aria-label={completed ? "Mark as active" : "Mark as completed"}
        onClick={onToggle}
      >
        <i className={completed ? "bi bi-check-circle" : "bi bi-circle"} />
      </button>

      <div className="flex-grow-1">
        <div className="d-flex flex-wrap align-items-center gap-2">
          <p
            className={
              "mb-0 small fw-semibold " +
              (completed ? "text-secondary text-decoration-line-through" : "")
            }
          >
            {title}
          </p>
          <span className="badge text-bg-light border">Due: {due || "—"}</span>
          <span
            className={
              "badge " + (priority === "High" ? "text-bg-warning" : "text-bg-light border")
            }
          >
            Priority: {priority}
          </span>
        </div>
      </div>

      <TaskActions onDelete={onDelete} />
    </li>
  );
}

export default function TasksCard({ items = [], onToggle, onDelete }) {
  return (
    <>
      <div className="card-header py-3 bg-white border-bottom">
        <h3 className="h6 mb-0 fw-semibold">Tasks</h3>
      </div>

      <ul className="list-group list-group-flush">
        {items.map((it) => (
          <TaskRow
            key={it.id}
            {...it}
            onToggle={() => onToggle(it.id)}
            onDelete={() => onDelete(it.id)}
          />
        ))}
        {items.length === 0 && (
          <li className="list-group-item py-4 text-center text-secondary small">
            No tasks match the current view.
          </li>
        )}
      </ul>
    </>
  );
}
    