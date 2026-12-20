import Result from "./components/Result";
import "./App.css";

function App() {
  const students = [
    { id: 1, name: "Ali", marks: 95 },
    { id: 2, name: "Ahmed", marks: 85 },
    { id: 3, name: "Hamza", marks: 75 },
    { id: 4, name: "Usman", marks: 65 },
    { id: 5, name: "Hassan", marks: 45 },
    { id: 6, name: "Bilal", marks: 55 }
  ];

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <div>
            <p className="subtitle">ACADEMIC REPORT</p>
            <h1>Students Result</h1>
            <p className="description">Student Examination Results</p>
          </div>
          <div className="total-box">
            <span>Total</span>
            <h2>{students.length}</h2>
            <span>Students</span>
          </div>
        </header>
        <div className="result-grid">
          {students.map((student) => (
            <Result key={student.id} student={student} />
          ))}
        </div>
        <footer className="footer">
          <h3>Well Done to All Passed Students!</h3>
          <p>Keep Working Hard!</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
