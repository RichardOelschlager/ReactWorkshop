import React from "react";
export default function HeaderBar() {
  return (
    <header className="bg-white border-bottom">
      <div className="container" style={{ maxWidth: 1040 }}>
        <div className="d-flex align-items-center justify-content-between py-4">
          <h1 className="h3 mb-0 fw-semibold">To-Do</h1>
          <small className="text-secondary">React • Bootstrap 5</small>
        </div>
      </div>
    </header>
  );
}
