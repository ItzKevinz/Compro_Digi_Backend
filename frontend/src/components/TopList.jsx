import "../styles/TopList.css";

function TopList({ title, data }) {
  return (
    <div className="toplist">
      <h3>{title}</h3>

      <div className="toplist-body">
        {data.map((item, index) => (
          <div key={index} className="top-item">
            <div className="top-info">
              <span>{item.name}</span>

              <span>{item.total}</span>
            </div>

            <div className="progress">
              <div
                className="progress-fill"
                style={{
                  width: `${item.percent}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopList;
