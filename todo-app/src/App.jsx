import React, { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import TopSearch from "./components/TopSearch.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TodoList from "./components/TodoList.jsx";

export default function App() {
  const people = ["— Select Person (Optional) —", "Alice", "Bob", "Charlie"];

  const [todos, setTodos] = useState([
    {
      id: 1,
      title: "Task 1",
      description: "Description for Task 1",
      due: "2025-11-10",
      assignee: "Alice",
      attachments: [],
      createdAt: new Date("2025-11-01T10:30:00"),
      completed: false,
    },
  ]);

  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return todos;
    return todos.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        (t.assignee || "").toLowerCase().includes(q)
    );
  }, [todos, search]);


  // Add a new todo from TaskForm draft
  const addTodo = async (draft) => {
    const id = Date.now();
    const atts = await Promise.all(
      (draft.attachments || []).map(async (file) => ({
        name: file.name,
        url: URL.createObjectURL(file),
        type: file.type,
      }))
    );
    const item = {
      id,
      title: draft.title.trim(),
      description: draft.description.trim(),
      due: draft.due || "",
      assignee: draft.assignee?.startsWith("—") ? "" : draft.assignee || "",
      attachments: atts,
      createdAt: new Date(),
      completed: false,
    };
    setTodos((prev) => [item, ...prev]);
  };

  // Toggle completion
  const toggle = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  // Delete a todo
  const remove = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  // Edit/save a todo (from editable row)
  const editTask = (id, newData) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...newData } : t)));

  // ------------------------------------------------------------------

  return (
    <div className="app-shell d-flex">
      <Sidebar />

      <div className="main flex-grow-1">
        <div className="container container-fixed py-4">
          {/* Top search bar matching the wireframe */}
          <TopSearch value={search} onChange={setSearch} />

          <hr className="hair" />

          {/* Big form card (title, description, due, assignee, attachments) */}
          <TaskForm people={people} onAdd={addTodo} />

          {/* Todos section */}
          <div className="mt-4">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <h5 className="mb-0">Todos</h5>
              <div className="btn-group">
                <button className="btn btn-ghost btn-sm" title="Sort">
                  <i className="bi bi-list" />
                </button>
                <button className="btn btn-ghost btn-sm" title="View">
                  <i className="bi bi-grid" />
                </button>
                <button className="btn btn-ghost btn-sm" title="Settings">
                  <i className="bi bi-gear" />
                </button>
              </div>
            </div>

            <TodoList
              items={filtered}
              onToggle={toggle}
              onDelete={remove}
              onEdit={editTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
