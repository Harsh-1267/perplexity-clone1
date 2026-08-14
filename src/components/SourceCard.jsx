function SourceCard({ source }) {

  return (
    <a
      href={source.url}
      target="_blank"
      rel="noreferrer"
      className="source-card"
    >

      <div className="source-number">
        {source.id}
      </div>

      <div className="source-content">

        <h3>{source.title}</h3>

        <p>{source.description}</p>

        <span>{source.url}</span>

      </div>

    </a>
  );
}

export default SourceCard;