import { Search, Paperclip, Mic } from "lucide-react";

function SearchBox({ query, setQuery, handleSearch }) {

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="search-container">

      <div className="search-box">

        <textarea
          placeholder="Ask anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          rows="1"
        />

        <div className="search-actions">

          <button className="search-icon">
            <Paperclip size={19} />
          </button>

          <button className="search-icon">
            <Mic size={19} />
          </button>

          <button
            className="search-submit"
            onClick={handleSearch}
          >
            <Search size={20} />
          </button>

        </div>

      </div>

      <div className="search-modes">

        <button className="mode active">
          🌐 Web
        </button>

        <button className="mode">
          📚 Research
        </button>

        <button className="mode">
          🧠 Deep Search
        </button>

      </div>

    </div>
  );
}

export default SearchBox;