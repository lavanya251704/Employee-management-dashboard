import { useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import employees from "../data/employees";
import "../App.css";

function Employees() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");

  const pageSize = 10;
  const departments = [
    ...new Set(employees.map((employee) => employee.department))
  ];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEmployees = employees
    .filter((employee) => {
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();
      const matchesSearch =
        !normalizedQuery ||
        fullName.includes(normalizedQuery) ||
        employee.email.toLowerCase().includes(normalizedQuery);
      const matchesDepartment =
        !departmentFilter || employee.department === departmentFilter;
      const matchesStatus = !statusFilter || employee.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    })
    .sort((left, right) => {
      let comparison = 0;

      if (sortBy === "name") {
        const leftName = `${left.firstName} ${left.lastName}`;
        const rightName = `${right.firstName} ${right.lastName}`;
        comparison = leftName.localeCompare(rightName);
      } else if (sortBy === "joiningDate") {
        comparison = left.joiningDate.localeCompare(right.joiningDate);
      } else {
        comparison = left.id - right.id;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

  const totalEmployees = filteredEmployees.length;
  const totalPages = Math.ceil(totalEmployees / pageSize);
  const firstEmployeeIndex = (currentPage - 1) * pageSize;
  const lastEmployeeIndex = Math.min(
    firstEmployeeIndex + pageSize,
    totalEmployees
  );
  const pageEmployees = filteredEmployees.slice(
    firstEmployeeIndex,
    lastEmployeeIndex
  );

  return (
    <DashboardLayout
      title="Employees"
      subtitle="Search and manage the employee directory."
      activePage="employees"
    >
      <section className="recent-section">
        <h2>Employee directory</h2>

        <div className="employee-controls">
          <label>
            Search employees
            <input
              type="search"
              value={searchQuery}
              placeholder="Search name or email"
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
            />
          </label>

          <label>
            Department
            <select
              value={departmentFilter}
              onChange={(event) => {
                setDepartmentFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All departments</option>
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </label>

          <label>
            Status
            <select
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">All statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>

          <label>
            Sort by
            <select
              value={sortBy}
              onChange={(event) => {
                setSortBy(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">Default order</option>
              <option value="name">Employee name</option>
              <option value="joiningDate">Joining date</option>
            </select>
          </label>

          <label>
            Sort direction
            <select
              value={sortDirection}
              onChange={(event) => {
                setSortDirection(event.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>
        </div>

        <div className="table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Joining Date</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {pageEmployees.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-employees">
                    No employees match your search and filters.
                  </td>
                </tr>
              ) : (
                pageEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.firstName} {employee.lastName}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td>{employee.position}</td>
                    <td>
                      <span
                        className={
                          employee.status === "Active"
                            ? "status-active"
                            : "status-inactive"
                        }
                      >
                        {employee.status}
                      </span>
                    </td>
                    <td>{employee.joiningDate}</td>
                    <td>
                      <Link
                        className="detail-link"
                        to={`/employees/${employee.id}`}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <p aria-live="polite">
            Showing {totalEmployees === 0 ? 0 : firstEmployeeIndex + 1}-
            {lastEmployeeIndex} of {totalEmployees} employees
          </p>

          <nav className="pagination-controls" aria-label="Employee pages">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;

              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-label={`Page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={currentPage >= totalPages}
              aria-label="Next page"
            >
              Next
            </button>
          </nav>
        </div>
      </section>
    </DashboardLayout>
  );
}

export default Employees;
