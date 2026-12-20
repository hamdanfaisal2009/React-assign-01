import Pass from "./Pass";
import Fail from "./Fail";

function Result({ student }) {
  let grade;

  if (student.marks >= 90) {
    grade = "A";
  } else if (student.marks >= 80) {
    grade = "B";
  } else if (student.marks >= 70) {
    grade = "C";
  } else if (student.marks >= 60) {
    grade = "D";
  } else if (student.marks >= 50) {
    grade = "E";
  } else {
    grade = "F";
  }

  if (student.marks >= 50) {
    return <Pass name={student.name} marks={student.marks} grade={grade} />;
  } else {
    return <Fail name={student.name} marks={student.marks} grade={grade} />;
  }
}
export default Result;
