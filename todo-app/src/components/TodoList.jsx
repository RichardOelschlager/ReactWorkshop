import React, { useState } from "react";

function formatDate(d) {
  try {
    return new Date(d).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}

function TodoItem({ item, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    title: item.title,
    description: item.description,
    due: item.due,
    assignee: item.assignee || "",
  });

  const changeField = (key, value) =>
    setDraft((prev) => ({ ...prev, [key]: value }));

  const save = () => {
    const title = draft.title.trim();
    const description = draft.description.trim();
    const due = draft.due;
    if (!title || !description || !due) {
      // simple required validation when editing
      return;
    }
    onEdit(item.id, {
      ...item,
      title,
      description,
      due,
      assignee: draft.assignee,
    });
    setEditing(false);
  };

  const cancel = () => {
    setDraft({
      title: item.title,
      description: item.description,
      due: item.due,
      assignee: item.assignee || "",
    });
    setEditing(false);
  };

  return (
    <div className="card card-ghost rounded-3 mb-3">
      <div className="card-body">
        <div className="d-flex align-items-start justify-content-between">
          <div className="me-3 flex-grow-1">
            {editing ? (
              <>
                <input
                  className="form-control form-control-sm mb-2"
                  value={draft.title}
                  onChange={(e) => changeField("title", e.target.value)}
                  placeholder="Title"
                />
                <textarea
                  className="form-control form-control-sm mb-2"
                  rows={2}
                  value={draft.description}
                  onChange={(e) =>
                    changeField("description", e.target.value)
                  }
                  placeholder="Description"
                />
                <div className="row g-2">
                  <div className="col-md-6">
                    <label className="form-label mb-1 small">Due Date</label>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      value={draft.due}
                      onChange={(e) => changeField("due", e.target.value)}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label mb-1 small">
                      Assignee (optional)
                    </label>
                    <input
                      className="form-control form-control-sm"
                      value={draft.assignee}
                      onChange={(e) =>
                        changeField("assignee", e.target.value)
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
                      item.completed
                        ? "text-muted text-decoration-line-through"
                        : ""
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

                {/* Attachments preview (optional) */}
                {item.attachments?.length > 0 && (
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <button className="btn btn-ghost btn-sm">
                      # attachments
                    </button>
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
                  className="btn btn-outline-success btn-sm"
                  title="Save"
                  onClick={save}
                >
                  <i className="bi bi-check-lg" />
                </button>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  title="Cancel"
                  onClick={cancel}
                >
                  <i className="bi bi-x-lg" />
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-outline-primary btn-sm"
                  title="Edit"
                  onClick={() => setEditing(true)}
                >
                  <i className="bi bi-pencil" />
                </button>
                <button
                  className="btn btn-outline-success btn-sm"
                  title="Complete"
                  onClick={() => onToggle(item.id)}
                >
                  <i className="bi bi-check2-circle" />
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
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
