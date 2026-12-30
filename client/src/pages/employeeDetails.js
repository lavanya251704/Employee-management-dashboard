import { Link, useParams } from "react-router-dom";
import employees from "../data/employees";
import "../App.css";

function EmployeeDetails() {
  const { id } = useParams();
  const employee = employees.find((entry) => entry.id === Number(id));

  if (!employee) {
    return (
      <main className="employee-detail-page">
        <Link className="back-link" to="/employees">
          &larr; Back to employees
        </Link>
        <h1>Employee not found</h1>
        <p>There is no employee with that ID.</p>
      </main>
    );
  }

  const fullName = `${employee.firstName} ${employee.lastName}`;

  return (
    <main className="employee-detail-page">
      <Link className="back-link" to="/employees">
        &larr; Back to employees
      </Link>

      <section className="employee-detail-card">
        <div className="employee-detail-heading">
          <div className="profile-circle" aria-hidden="true">
            {employee.firstName.charAt(0)}
          </div>
          <div>
            <p className="eyebrow blue">EMPLOYEE PROFILE</p>
            <h1>{fullName}</h1>
            <span
              className={
                employee.status === "Active"
                  ? "status-active"
                  : "status-inactive"
              }
            >
              {employee.status}
            </span>
          </div>
        </div>

        <dl className="employee-detail-grid">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${employee.email}`}>{employee.email}</a></dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href={`tel:${employee.phone}`}>{employee.phone}</a></dd>
          </div>
          <div>
            <dt>Department</dt>
            <dd>{employee.department}</dd>
          </div>
          <div>
            <dt>Position</dt>
            <dd>{employee.position}</dd>
          </div>
          <div>
            <dt>Joining date</dt>
            <dd>{employee.joiningDate}</dd>
          </div>
          <div>
            <dt>Employee ID</dt>
            <dd>{employee.id}</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}

export default EmployeeDetails;
