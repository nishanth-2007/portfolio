import "./TimeLine.css";

function TimeLine({ title, items }) {
  return (
    <section className="timeline">
      <h2  className="timeline-title">{title}</h2>

      <div className="timeline-list">
        {items.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <h3>{item.title}</h3>

              <span>{item.period}</span>

              <p>{item.institution}</p>

              <p>{item.description}</p>

              <p>{item.percentage}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default TimeLine;
