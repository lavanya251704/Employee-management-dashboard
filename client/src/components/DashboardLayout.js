import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function DashboardLayout({ title, subtitle, activePage, children }) {
  const { user, logout } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth > 650);
  const displayedUser = user ? user.slice(0, 15) : "Signed in user";
  const userMenuRef = useRef(null);

  useEffect(() => {
    if (!isUserMenuOpen) {
      return undefined;
    }

    const closeOnOutsideClick = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isUserMenuOpen]);

  useEffect(() => {
    if (!isSidebarOpen || window.innerWidth > 650) {
      return undefined;
    }

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isSidebarOpen]);

  const closeMobileSidebar = () => {
    if (window.innerWidth <= 650) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className={`dashboard-container${isSidebarOpen ? "" : " sidebar-closed"}`}>
      <aside
        className="sidebar"
        id="dashboard-sidebar"
        aria-hidden={!isSidebarOpen}
      >
        <div className="sidebar-header">
          <h2 className="logo">HRDesk</h2>
          <button
            type="button"
            className="sidebar-close-toggle"
            aria-label="Close mobile navigation"
            onClick={() => setIsSidebarOpen(false)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav>
          <Link
            to="/dashboard"
            className={activePage === "dashboard" ? "active-link" : ""}
            onClick={closeMobileSidebar}
          >
            Dashboard
          </Link>
          <Link
            to="/employees"
            className={activePage === "employees" ? "active-link" : ""}
            onClick={closeMobileSidebar}
          >
            Employees
          </Link>
        </nav>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      {isSidebarOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Dismiss navigation overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header-content">
            <button
              type="button"
              className="sidebar-toggle"
              aria-label={isSidebarOpen ? "Close navigation" : "Open navigation"}
              aria-controls="dashboard-sidebar"
              aria-expanded={isSidebarOpen}
              onClick={() => setIsSidebarOpen((isOpen) => !isOpen)}
            >
              <span aria-hidden="true">{isSidebarOpen ? "<<" : "☰"}</span>
            </button>
            <div>
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>

          <div className="profile-menu" ref={userMenuRef}>
            <button
              type="button"
              className="profile-menu-trigger"
              aria-label={isUserMenuOpen ? "Close user menu" : "Open user menu"}
              aria-controls="user-menu"
              aria-expanded={isUserMenuOpen}
              onClick={() => setIsUserMenuOpen((isOpen) => !isOpen)}
            >
              
              <span className="profile-circle" aria-hidden="true">
                {user ? user.charAt(0).toUpperCase() : "U"}
              </span>
            </button>

            {isUserMenuOpen && (
              <div
                id="user-menu"
                className="profile-menu-panel"
                role="group"
                aria-label="User menu"
              >
                <div className="profile-menu-user" role="none">
                  <span className="profile-menu-label">User</span>
                  <strong>{displayedUser}</strong>
                </div>
                <button
                  type="button"
                  className="profile-menu-logout"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;
