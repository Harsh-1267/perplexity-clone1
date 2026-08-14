import { useState } from "react";
import ReactMarkdown from "react-markdown";

import {
  Search,
  Plus,
  MessageSquare,
  Compass,
  Library,
  User,
  ArrowUp,
  Paperclip,
  Globe,
  Sparkles,
  ExternalLink,
} from "lucide-react";

import "./App.css";

function App() {

  const [query, setQuery] = useState("");

  const [searches, setSearches] = useState([]);

  const [loading, setLoading] = useState(false);


  // =====================================
  // SEARCH FUNCTION
  // =====================================

  const handleSearch = async () => {

    if (!query.trim() || loading) return;

    const currentQuery =
      query.trim();

    setQuery("");

    setLoading(true);


    // Add temporary result

    setSearches((prev) => [

      ...prev,

      {

        question: currentQuery,

        answer: "Searching the web...",

        sources: [],

        loading: true,

      },

    ]);


    try {

      const response = await fetch(
        "http://localhost:5001/api/search",
        {

          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            query: currentQuery,
          }),

        }
      );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.error ||
          "Search failed"
        );

      }


      // Update result

      setSearches((prev) => {

        const updated =
          [...prev];

        updated[
          updated.length - 1
        ] = {

          question:
            currentQuery,

          answer:
            data.answer,

          sources:
            data.sources || [],

          loading:
            false,

        };

        return updated;

      });


    } catch (error) {

      console.error(error);


      setSearches((prev) => {

        const updated =
          [...prev];


        updated[
          updated.length - 1
        ] = {

          question:
            currentQuery,

          answer:
            "Unable to connect to the AI server. Please make sure the backend is running.",

          sources: [],

          loading:
            false,

        };


        return updated;

      });

    }


    setLoading(false);

  };


  // =====================================
  // ENTER KEY
  // =====================================

  const handleKeyDown = (e) => {

    if (
      e.key === "Enter" &&
      !e.shiftKey
    ) {

      e.preventDefault();

      handleSearch();

    }

  };


  // =====================================
  // UI
  // =====================================

  return (

    <div className="app">


      {/* =============================== */}
      {/* SIDEBAR */}
      {/* =============================== */}

      <aside className="sidebar">

        <div className="sidebar-top">

          <div className="logo">

            <div className="logo-mark">
              P
            </div>

            <span>
              Perplexity
            </span>

          </div>


          <button
            className="new-thread"

            onClick={() => {

              setSearches([]);

              setQuery("");

            }}
          >

            <Plus size={18} />

            <span>
              New Thread
            </span>

          </button>


          <nav className="nav-menu">

            <button className="nav-item active">

              <Search size={19} />

              <span>
                Search
              </span>

            </button>


            <button className="nav-item">

              <Compass size={19} />

              <span>
                Discover
              </span>

            </button>


            <button className="nav-item">

              <Library size={19} />

              <span>
                Library
              </span>

            </button>

          </nav>

        </div>


        <div className="sidebar-bottom">

          <button className="nav-item">

            <User size={19} />

            <span>
              Sign in
            </span>

          </button>

        </div>

      </aside>


      {/* =============================== */}
      {/* MAIN CONTENT */}
      {/* =============================== */}

      <main className="main-content">


        {/* TOP BAR */}

        <header className="topbar">

          <div></div>

          <button className="sign-in-btn">
            Sign in
          </button>

        </header>


        {/* SEARCH SECTION */}

        <section className="search-section">


          {/* HERO */}

          {searches.length === 0 && (

            <div className="hero">

              <div className="hero-icon">

                <Sparkles size={24} />

              </div>


              <h1>
                Where knowledge begins.
              </h1>


              <p>
                Ask anything and search the web
                for accurate answers.
              </p>

            </div>

          )}


          {/* SEARCH BOX */}

          <div className="search-box">

            <textarea

              value={query}

              onChange={(e) =>
                setQuery(e.target.value)
              }

              onKeyDown={handleKeyDown}

              placeholder="Ask anything..."

              rows="1"

            />


            <div className="search-actions">


              <div className="left-actions">

                <button className="icon-button">

                  <Paperclip size={18} />

                </button>


                <button className="mode-button">

                  <Globe size={17} />

                  <span>
                    Web
                  </span>

                </button>

              </div>


              <button

                className="submit-button"

                onClick={handleSearch}

                disabled={
                  !query.trim() ||
                  loading
                }

              >

                <ArrowUp size={19} />

              </button>

            </div>

          </div>


          {/* SUGGESTIONS */}

          {searches.length === 0 && (

            <div className="suggestions">

              <button

                onClick={() =>
                  setQuery(
                    "What is artificial intelligence?"
                  )
                }

              >
                Explain AI
              </button>


              <button

                onClick={() =>
                  setQuery(
                    "What are the latest web development trends?"
                  )
                }

              >
                Web development trends
              </button>


              <button

                onClick={() =>
                  setQuery(
                    "What are the latest AI developments?"
                  )
                }

              >
                Latest AI developments
              </button>

            </div>

          )}


          {/* =============================== */}
          {/* RESULTS */}
          {/* =============================== */}

          {searches.length > 0 && (

            <div className="results">


              {searches.map(
                (item, index) => (

                  <div
                    className="result-card"
                    key={index}
                  >


                    {/* QUESTION */}

                    <div className="result-question">

                      <MessageSquare
                        size={18}
                      />

                      <span>
                        {item.question}
                      </span>

                    </div>


                    {/* ANSWER */}

                    <div className="result-answer">


                      <div className="answer-title">

                        <Sparkles
                          size={17}
                        />

                        <span>
                          Answer
                        </span>

                      </div>


                      <div className="markdown-answer">

                        <ReactMarkdown>

                          {item.answer}

                        </ReactMarkdown>

                      </div>


                      {/* =============================== */}
                      {/* SOURCES */}
                      {/* =============================== */}

                      {item.sources &&
                        item.sources.length > 0 && (

                          <div className="sources">


                            <h3>
                              Sources
                            </h3>


                            <div className="source-list">


                              {item.sources.map(

                                (
                                  source,
                                  sourceIndex
                                ) => (

                                  <a

                                    key={
                                      sourceIndex
                                    }

                                    href={
                                      source.url
                                    }

                                    target="_blank"

                                    rel="noopener noreferrer"

                                    className="source-card"

                                  >


                                    <div className="source-info">


                                      <Globe
                                        size={17}
                                      />


                                      <div>

                                        <div className="source-title">

                                          {
                                            source.title
                                          }

                                        </div>


                                        <div className="source-domain">

                                          {
                                            source.domain
                                          }

                                        </div>

                                      </div>


                                    </div>


                                    <ExternalLink
                                      size={15}
                                    />


                                  </a>

                                )

                              )}

                            </div>

                          </div>

                        )}

                    </div>

                  </div>

                )

              )}

            </div>

          )}

        </section>

      </main>

    </div>

  );

}

export default App;
