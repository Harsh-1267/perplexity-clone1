import {
  X,
  Search,
  Clock,
  Settings,
  MessageSquare
} from "lucide-react";

function Sidebar({ sidebarOpen, setSidebarOpen }) {

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>

      <div className="sidebar-header">

        <div className="logo">
          <div className="logo-icon">P</div>
          <span>PIVOT AI</span>
        </div>

        <button
          className="icon-btn"
          onClick={() => setSidebarOpen(false)}
        >
          <X size={22} />
        </button>

      </div>

      <button className="sidebar-search">
        <Search size={18} />
        Search
      </button>

      <div className="sidebar-menu">

        <div className="menu-item">
          <MessageSquare size={18} />
          New Thread
        </div>

        <div className="menu-item">
          <Clock size={18} />
          History
        </div>

      </div>

      <div className="sidebar-bottom">

        <div className="menu-item">
          <Settings size={18} />
          Settings
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;