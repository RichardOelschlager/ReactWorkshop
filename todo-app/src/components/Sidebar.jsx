import React from "react";

export default function Sidebar() {
  return (
    <aside className="sidebar position-fixed top-0 bottom-0 start-0 d-flex flex-column p-3">
      {/* Top icon */}
      <div className="mb-4">
        <button className="btn btn-light w-100 d-flex align-items-center justify-content-center">
          <i className="bi bi-grid-3x3-gap" />
        </button>
      </div>

      {/* Main nav */}
      <ul className="nav nav-pills flex-column gap-1">
        <li className="nav-item">
          <a className="nav-link d-flex align-items-center gap-2" href="#">
            <i className="bi bi-speedometer2" /> Dashboard
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link d-flex align-items-center gap-2" href="#">
            <i className="bi bi-people" /> Users
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link d-flex align-items-center gap-2 active" href="#">
            <i className="bi bi-check2-square" /> Tasks
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link d-flex align-items-center gap-2" href="#">
            <i className="bi bi-gear" /> Settings
          </a>
        </li>
      </ul>

      {/* Bottom: username + logout */}
      <div className="mt-auto pt-4 small">
        <div className="text-muted mb-1">username</div>
        <button className="btn btn-link p-0 d-inline-flex align-items-center gap-2">
          <i className="bi bi-box-arrow-right" /> Logout
        </button>
      </div>
    </aside>
  );
}
