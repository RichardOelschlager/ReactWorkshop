import React, { useState } from "react";

export default function TaskForm({ people = [], onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [due, setDue] = useState("");
  const [assignee, setAssignee] = useState(people[0] || "");
  const [files, setFiles] = useState([]); // FileList -> array

  const handleFiles = (e) => setFiles(Array.from(e.target.files || []));

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({ title, description, due, assignee: assignee.startsWith("—") ? "" : assignee, attachments: files });
    setTitle(""); setDescription(""); setDue(""); setAssignee(people[0] || ""); setFiles([]);
  };

  return (
    <div className="card card-ghost rounded-3">
      <div className="card-body">
        <form onSubmit={submit}>
          {/* Title */}
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              className="form-control input-like"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder=""
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control input-like"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Due + Assign */}
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label">Due Date</label>
              <div className="position-relative">
                <input
                  type="date"
                  className="form-control input-like pe-5"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                />
                <i className="bi bi-calendar2 position-absolute top-50 end-0 translate-middle-y me-2" />
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label">Assign to Person (Optional)</label>
              <div className="position-relative">
                <select
                  className="form-select input-like pe-5"
                  value={assignee}
                  onChange={(e) => setAssignee(e.target.value)}
                >
                  {people.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <i className="bi bi-person position-absolute top-50 end-0 translate-middle-y me-2" />
              </div>
            </div>
          </div>

          {/* Attachments (choose files + name area like wireframe) */}
          <div className="mb-3">
            <label className="form-label">Attachments</label>
            <div className="d-flex align-items-center gap-3">
              <input type="file" multiple onChange={handleFiles} />
              <div className="text-muted small">
                {files.length ? `${files.length} file(s) selected` : "No file chosen"}
              </div>
            </div>
          </div>

          {/* large empty box (wireframe shows a big note area) */}
          <div className="mb-3">
            <div className="form-control input-like" style={{ height: 120 }} />
          </div>

          {/* Add Todo button aligned to the right like wireframe */}
          <div className="d-flex justify-content-end">
            <button className="btn btn-ghost" type="submit">
              + Add Todo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
