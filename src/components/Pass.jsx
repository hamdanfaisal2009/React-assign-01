function Pass({ name, marks, grade }) {
  return (
    <div className="student-card">
      <div className="card-top">
        <div className="student-avatar">{name.charAt(0)}</div>
        <span className="status passed">Passed</span>
      </div>
      <h2>{name}</h2>
      <div className="student-details">
        <p>Marks: <strong>{marks} / 100</strong></p>
        <p>Grade: <strong>{grade}</strong></p>
      </div>
      <div className="result-status success">
        <span className="status-icon">✓</span>
        Passed
      </div>
    </div>
  );
}
export default Pass;
