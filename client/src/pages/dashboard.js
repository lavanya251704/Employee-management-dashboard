import React from "react";
import DashboardLayout from "../components/DashboardLayout";
import employees from "../data/employees";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import "../App.css";

function Dashboard() {

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
  ).length;

  const departments = [
    ...new Set(employees.map((emp) => emp.department))
  ];

  const totalDepartments = departments.length;

  const departmentData = departments.map((department) => ({
    name: department,
    employees: employees.filter(
      (emp) => emp.department === department
    ).length
  }));

  const statusData = [
    {
      name: "Active",
      employees: activeEmployees
    },
    {
      name: "Inactive",
      employees: inactiveEmployees
    }
  ];

  const COLORS = [
    "#4F46E5",
    "#0EA5E9",
    "#F59E0B",
    "#10B981"
  ];

  return (
    <DashboardLayout
      title="Dashboard"
      subtitle="Welcome to Employee Management System"
      activePage="dashboard"
    >

        <section className="welcome-section">

          <h2>Welcome back!</h2>

          <p>
            Here is an overview of your organization's employees.
          </p>

        </section>

        <section className="stats-container">

          <div className="stat-card">
            <div className="stat-icon purple">👥</div>
            <p>Total Employees</p>
            <h2>{totalEmployees}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <p>Active Employees</p>
            <h2>{activeEmployees}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">●</div>
            <p>Inactive Employees</p>
            <h2>{inactiveEmployees}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">▣</div>
            <p>Total Departments</p>
            <h2>{totalDepartments}</h2>
          </div>

        </section>


        <section className="charts-container">


          <div className="chart-card">

            <h3>Employees by Department</h3>

            <ResponsiveContainer width="100%" height={300}>

              <PieChart>

                <Pie
                  data={departmentData}
                  dataKey="employees"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >

                  {departmentData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}

                </Pie>

                <Tooltip />
                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

          <div className="chart-card">

            <h3>Employee Status</h3>

            <ResponsiveContainer width="100%" height={300}>

              <BarChart data={statusData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis allowDecimals={false} />

                <Tooltip />

                <Bar
                  dataKey="employees"
                  fill="#4F46E5"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </section>

        <footer className="dashboard-footer">
          © 2026 HRDesk | Employee Management Dashboard
        </footer>

    </DashboardLayout>
  );
}

export default Dashboard;