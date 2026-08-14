import { useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SearchBox from "./components/SearchBox";
import Answer from "./components/Answer";
import SourceCard from "./components/SourceCard";

import "./App.css";

function App() {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [query, setQuery] = useState("");

  const [loading, setLoading] = useState(false);

  const [answer, setAnswer] = useState("");

  const [sources, setSources] = useState([]);

  const handleSearch = () => {

    if (!query.trim()) return;

    setLoading(true);

    // Temporary frontend data
    setTimeout(() => {

      setAnswer(
        `## What is the MERN Stack?

The **MERN stack** is a popular JavaScript-based technology stack used for building modern web applications.

It consists of:

- **MongoDB** — Database
- **Express.js** — Backend framework
- **React** — Frontend library
- **Node.js** — Runtime environment

These technologies allow developers to build full-stack applications using JavaScript.
`
      );

      setSources([
        {
          id: 1,
          title: "MongoDB",
          description: "Official MongoDB documentation",
          url: "https://www.mongodb.com"
        },
        {
          id: 2,
          title: "React",
          description: "Official React documentation",
          url: "https://react.dev"
        },
        {
          id: 3,
          title: "Node.js",
          description: "Official Node.js website",
          url: "https://nodejs.org"
        }
      ]);

      setLoading(false);

    }, 1500);
  };

  return (
    <div className="app">

      <Navbar setSidebarOpen={setSidebarOpen} />

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="main">

        {!answer && !loading ? (

          <section className="hero">

            <h1>
              Ask anything.
            </h1>

            <p>
              Search the web and get AI-powered answers.
            </p>

            <SearchBox
              query={query}
              setQuery={setQuery}
              handleSearch={handleSearch}
            />

          </section>

        ) : (

          <section className="results">

            <div className="question">
              <span>You</span>
              <h1>{query}</h1>
            </div>

            <Answer
              answer={answer}
              loading={loading}
            />

            {!loading && sources.length > 0 && (

              <div className="sources">

                <h2>Sources</h2>

                <div className="source-grid">

                  {sources.map((source) => (
                    <SourceCard
                      key={source.id}
                      source={source}
                    />
                  ))}

                </div>

              </div>

            )}

            <SearchBox
              query={query}
              setQuery={setQuery}
              handleSearch={handleSearch}
            />

          </section>

        )}

      </main>

    </div>
  );
}

export default App;