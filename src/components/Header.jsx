import { Menu, Plus, Settings } from "lucide-react";

function Header({ sidebarOpen, setSidebarOpen }) {
  return (
    <header className="header">
      <div className="header-left">
        <button
          className="icon-button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <Menu size={21} />
        </button>

        <div className="logo">
          <span className="logo-icon">P</span>
          <span>Perplexity Clone</span>
        </div>
      </div>

      <div className="header-right">
        <button className="new-thread">
          <Plus size={18} />
          New Thread
        </button>

        <button className="icon-button">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}

export default Header;