import React from "react";
import TitleInput from "./atoms/TitleInput.jsx";
import DateInput from "./atoms/DateInput.jsx";
import PrioritySelect from "./atoms/PrioritySelect.jsx";
import AddButton from "./atoms/AddButton.jsx";

export default function NewTaskCard({ draft, setDraft, onAdd }) {
  return (
    <div className="card shadow-sm rounded-4 border-0">
      <div className="card-header py-3 bg-white border-bottom">
        <h2 className="h5 mb-0 fw-semibold">New Task</h2>
      </div>
      <div className="card-body">
        <div className="row g-3 align-items-end">
          <TitleInput value={draft.title} onChange={(v) => setDraft((d) => ({ ...d, title: v }))} />
          <DateInput value={draft.due} onChange={(v) => setDraft((d) => ({ ...d, due: v }))} />
          <PrioritySelect value={draft.priority} onChange={(v) => setDraft((d) => ({ ...d, priority: v }))} />
          <AddButton onClick={onAdd} disabled={!draft.title.trim()} />
        </div>
      </div>
    </div>
  );
}
