import ReactMarkdown from "react-markdown";

function Answer({ answer, loading }) {

  if (loading) {
    return (
      <div className="answer-container">

        <div className="loading">
          <div className="loader"></div>
          <p>Searching the web...</p>
        </div>

      </div>
    );
  }

  if (!answer) {
    return null;
  }

  return (
    <div className="answer-container">

      <div className="answer-header">
        <div className="answer-icon">P</div>

        <div>
          <h2>Answer</h2>
          <span>AI Generated Response</span>
        </div>
      </div>

      <div className="answer-content">
        <ReactMarkdown>
          {answer}
        </ReactMarkdown>
      </div>

    </div>
  );
}

export default Answer;