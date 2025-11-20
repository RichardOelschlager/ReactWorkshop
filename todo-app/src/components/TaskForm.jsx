import React, { useMemo, useRef, useState } from "react";

const initialDraft = {
  title: "",
  description: "",
  due: "",
  assignee: "",
  attachments: [],
};

function validate(draft) {
  const errors = {};
  if (!draft.title.trim()) errors.title = "Title is required.";
  if (!draft.description.trim()) errors.description = "Description is required.";
  if (!draft.due) errors.due = "Due date is required.";
  return { valid: Object.keys(errors).length === 0, errors };
}

export default function TaskForm({ people = [], onAdd }) {
  const [draft, setDraft] = useState(initialDraft);
  const [touched, setTouched] = useState({});
  const fileRef = useRef(null);

  const { valid, errors } = useMemo(() => validate(draft), [draft]);

  const setField = (key, value) => setDraft((d) => ({ ...d, [key]: value }));
  const markTouched = (key) => setTouched((t) => ({ ...t, [key]: true }));

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    setField("attachments", files);
  };

  const submit = (e) => {
    e.preventDefault();
    setTouched({ title: true, description: true, due: true });
    if (!valid) return;

    onAdd(draft);

    // reset
    setDraft(initialDraft);
    setTouched({});
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="card card-ghost rounded-3">
      <div className="card-body">
        <form onSubmit={submit} noValidate>
          {/* Title */}
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              className={`form-control input-like ${
                touched.title && errors.title ? "is-invalid" : ""
              }`}
              value={draft.title}
              onChange={(e) => setField("title", e.target.value)}
              onBlur={() => markTouched("title")}
            />
            {touched.title && errors.title && (
              <div className="invalid-feedback">{errors.title}</div>
            )}
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              rows={3}
              className={`form-control input-like ${
                touched.description && errors.description ? "is-invalid" : ""
              }`}
              value={draft.description}
              onChange={(e) => setField("description", e.target.value)}
              onBlur={() => markTouched("description")}
            />
            {touched.description && errors.description && (
              <div className="invalid-feedback">{errors.description}</div>
            )}
          </div>

          {/* Due + Assignee */}
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label">Due Date</label>
              <div className="position-relative">
                <input
                  type="date"
                  className={`form-control input-like pe-5 ${
                    touched.due && errors.due ? "is-invalid" : ""
                  }`}
                  value={draft.due}
                  onChange={(e) => setField("due", e.target.value)}
                  onBlur={() => markTouched("due")}
                />
                <i className="bi bi-calendar2 position-absolute top-50 end-0 translate-middle-y me-2" />
                {touched.due && errors.due && (
                  <div className="invalid-feedback d-block">{errors.due}</div>
                )}
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Assign to Person (Optional)</label>
              <div className="position-relative">
                <select
                  className="form-select input-like pe-5"
                  value={draft.assignee}
                  onChange={(e) => setField("assignee", e.target.value)}
                >
                  {people.length ? (
                    people.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))
                  ) : (
                    <option value="">— Select Person (Optional) —</option>
                  )}
                </select>
                <i className="bi bi-person position-absolute top-50 end-0 translate-middle-y me-2" />
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div className="mb-3">
            <label className="form-label">Attachments</label>
            <div className="d-flex align-items-center gap-3">
              <input ref={fileRef} type="file" multiple onChange={handleFiles} />
              <div className="text-muted small">
                {draft.attachments.length
                  ? `${draft.attachments.length} file(s) selected`
                  : "No file chosen"}
              </div>
            </div>
          </div>

          {/* Big empty box like in the wireframe */}
          <div className="mb-3">
            <div className="form-control input-like" style={{ height: 120 }} />
          </div>

          <div className="d-flex justify-content-end">
            <button
              className="btn btn-ghost"
              type="submit"
              disabled={!valid}
            >
              + Add Todo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
