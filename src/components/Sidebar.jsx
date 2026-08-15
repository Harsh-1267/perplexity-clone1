import {
  Clock3,
  MessageSquare,
  Search,
  Plus,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <button className="new-search-button">
        <Plus size={18} />
        New Search
      </button>

      <div className="sidebar-section">
        <div className="sidebar-title">
          <Clock3 size={16} />
          Recent
        </div>

        <div className="history-item">
          <MessageSquare size={16} />
          AI and Machine Learning
        </div>

        <div className="history-item">
          <MessageSquare size={16} />
          React development
        </div>

        <div className="history-item">
          <MessageSquare size={16} />
          LangChain agents
        </div>

        <div className="history-item">
          <MessageSquare size={16} />
          Web development
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">
          <Search size={16} />
          Explore
        </div>

        <div className="history-item">
          Academic Research
        </div>

        <div className="history-item">
          YouTube
        </div>

        <div className="history-item">
          Reddit
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;