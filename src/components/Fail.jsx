function Fail({ name, marks, grade }) {
  return (
    <div className="student-card">
      <div className="card-top">
        <div className="student-avatar">{name.charAt(0)}</div>
        <span className="status failed">Failed</span>
      </div>
      <h2>{name}</h2>
      <div className="student-details">
        <p>Marks: <strong>{marks} / 100</strong></p>
        <p>Grade: <strong>{grade}</strong></p>
      </div>
      <div className="result-status danger">
        <span className="status-icon">✕</span>
        Failed
      </div>
    </div>
  );
}
export default Fail;
