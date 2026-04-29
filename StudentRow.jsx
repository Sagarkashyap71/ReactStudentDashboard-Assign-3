function StudentRow({ student, index, updateScore }) {
  const status = student.score >= 40 ? "Pass" : "Fail";

  return (
    <tr>
      <td>{student.name}</td>

      <td>
        <input
          type="number"
          value={student.score}
          onChange={(e) => updateScore(index, e.target.value)}
        />
      </td>

      <td className={status === "Pass" ? "pass" : "fail"}>
        {status}
      </td>
    </tr>
  );
}

export default StudentRow;