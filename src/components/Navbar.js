import { Menu, Plus, User } from "lucide-react";

function Navbar({ setSidebarOpen }) {
  return (
    <nav className="navbar">

      <div className="nav-left">
        <button
          className="icon-btn menu-btn"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={22} />
        </button>

        <div className="logo">
          <div className="logo-icon">P</div>
          <span>PIVOT AI</span>
        </div>
      </div>

      <div className="nav-right">

        <button className="new-thread">
          <Plus size={18} />
          New Thread
        </button>

        <button className="profile-btn">
          <User size={20} />
        </button>

      </div>

    </nav>
  );
}

export default Navbar;