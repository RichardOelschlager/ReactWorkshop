import React, { useState } from "react";

function formatDate(dt) {
  try {
    return new Date(dt).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

function TodoItem({ item, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ ...item });

  const handleSave = () => {
    onEdit(item.id, draft);
    setEditing(false);
  };

  const handleCancel = () => {
    setDraft({ ...item });
    setEditing(false);
  };

  return (
    <div className="card card-ghost rounded-3 mb-3">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <div className="me-3 flex-grow-1">
            {/* Editable or read mode */}
            {editing ? (
              <>
                <div className="mb-2">
                  <input
                    className="form-control form-control-sm mb-2"
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  />
                  <textarea
                    className="form-control form-control-sm"
                    rows={2}
                    value={draft.description}
                    onChange={(e) =>
                      setDraft({ ...draft, description: e.target.value })
                    }
                  />
                </div>

                <div className="row g-2 small">
                  <div className="col-md-6">
                    <label className="form-label mb-1">Due Date</label>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      value={draft.due}
                      onChange={(e) => setDraft({ ...draft, due: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label mb-1">Assignee</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={draft.assignee}
                      onChange={(e) =>
                        setDraft({ ...draft, assignee: e.target.value })
                      }
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <button
                    className={
                      "btn btn-sm rounded-circle " +
                      (item.completed ? "btn-dark" : "btn-outline-secondary")
                    }
                    style={{ width: 24, height: 24 }}
                    onClick={() => onToggle(item.id)}
                    aria-label="toggle"
                  >
                    <i
                      className={
                        item.completed ? "bi bi-check2-circle" : "bi bi-circle"
                      }
                    />
                  </button>
                  <strong
                    className={
                      item.completed ? "text-muted text-decoration-line-through" : ""
                    }
                  >
                    {item.title}
                  </strong>
                </div>

                <div
                  className={
                    "text-muted small " +
                    (item.completed ? "text-decoration-line-through" : "")
                  }
                >
                  {item.description}
                </div>

                <div className="d-flex flex-wrap align-items-center gap-3 mt-2 small">
                  {item.due && (
                    <span>
                      <i className="bi bi-calendar2 me-1" />
                      Due: {item.due}
                    </span>
                  )}
                  <span className="ms-auto">
                    Created {formatDate(item.createdAt)}
                  </span>
                </div>

                {item.attachments?.length > 0 && (
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <button className="btn btn-ghost btn-sm"># attachments</button>
                    <div className="todo-attachments d-flex align-items-center gap-1">
                      {item.attachments.map((a, idx) => (
                        <img key={idx} src={a.url} alt={a.name} title={a.name} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Buttons on the right */}
          <div className="btn-group">
            {editing ? (
              <>
                <button
                  className="btn btn-ghost btn-sm text-success"
                  onClick={handleSave}
                  title="Save"
                >
                  <i className="bi bi-check-lg" />
                </button>
                <button
                  className="btn btn-ghost btn-sm text-secondary"
                  onClick={handleCancel}
                  title="Cancel"
                >
                  <i className="bi bi-x-lg" />
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-ghost btn-sm"
                  title="Edit"
                  onClick={() => setEditing(true)}
                >
                  <i className="bi bi-pencil" />
                </button>
                <button
                  className="btn btn-ghost btn-sm text-success"
                  title="Complete"
                  onClick={() => onToggle(item.id)}
                >
                  <i className="bi bi-check2-circle" />
                </button>
                <button
                  className="btn btn-ghost btn-sm text-danger"
                  title="Delete"
                  onClick={() => onDelete(item.id)}
                >
                  <i className="bi bi-trash" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TodoList({ items, onToggle, onDelete, onEdit }) {
  if (!items.length) {
    return (
      <div className="card card-ghost rounded-3">
        <div className="card-body text-center text-muted">No tasks</div>
      </div>
    );
  }
  return (
    <div>
      {items.map((it) => (
        <TodoItem
          key={it.id}
          item={it}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
