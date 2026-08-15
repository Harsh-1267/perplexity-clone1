import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SearchBox from "./components/SearchBox";
import FocusModes from "./components/FocusModes";
import ChatMessage from "./components/ChatMessage";
import Sources from "./components/Sources";
import Suggestions from "./components/Suggestions";
import "./App.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [focusMode, setFocusMode] = useState("web");
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSearch = () => {
    if (!query.trim()) return;

    const userMessage = {
      role: "user",
      content: query,
    };

    const assistantMessage = {
      role: "assistant",
      content:
        "This is a demo response. Your LangChain backend will be connected here next.",
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      assistantMessage,
    ]);

    setQuery("");
  };

  return (
    <div className="app">
      <Header
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="app-body">
        {sidebarOpen && <Sidebar />}

        <main className="main-content">
          {messages.length === 0 ? (
            <div className="welcome-section">
              <div className="welcome-content">
                <h1>What do you want to know?</h1>

                <p>
                  Search the web, explore research, or ask anything.
                </p>

                <SearchBox
                  query={query}
                  setQuery={setQuery}
                  handleSearch={handleSearch}
                />

                <FocusModes
                  focusMode={focusMode}
                  setFocusMode={setFocusMode}
                />
              </div>
            </div>
          ) : (
            <div className="chat-container">
              {messages.map((message, index) => (
                <ChatMessage
                  key={index}
                  message={message}
                />
              ))}

              <Sources />

              <Suggestions />

              <div className="bottom-search">
                <SearchBox
                  query={query}
                  setQuery={setQuery}
                  handleSearch={handleSearch}
                />

                <FocusModes
                  focusMode={focusMode}
                  setFocusMode={setFocusMode}
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;