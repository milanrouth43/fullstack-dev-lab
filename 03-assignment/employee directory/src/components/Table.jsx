
import { Link } from "react-router";

// Common styling for table cells
const cellStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left"
};

function Table({ employees }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse"
        }}
      >
        <thead>
          <tr>
            <th scope="col" style={cellStyle}>Name</th>
            <th scope="col" style={cellStyle}>Email</th>
            <th scope="col" style={cellStyle}>Department</th>
            <th scope="col" style={cellStyle}>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td style={cellStyle}>
                {employee.name}
              </td>

              <td style={cellStyle}>
                {employee.email}
              </td>

              <td style={cellStyle}>
                {employee.department}
              </td>

              <td style={cellStyle}>
                <Link to={`/employees/${employee.id}`}>
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
