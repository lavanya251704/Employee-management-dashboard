# Employee-management-dashboard
Employee management dashboard
A responsive employee management dashboard built with React. It includes an overview dashboard and a searchable employee directory using local mock data.

# Project Setup

Requirements: Node.js and npm.

From the repository root, run:

```sh
cd client
npm install
npm start
```

Open http://localhost:3000 to view it in your browser.
Credentials - UN: demo@hrdesk.com PW: d@mo2O26

# Technologies Used
React,
React Router,
Recharts,
CSS,
Create React App

# Features

1. Mock login and protected application pages
2. Dashboard summary cards and charts
3. Employee directory with 35 local mock records
4. Search, department/status filters, sorting, and pagination
5. Employee profile pages
6. Responsive, collapsible navigation

# Additional Decisions
1.Employee records are stored locally in src/data/employees.js; no API setup is required.
2.Mock authentication is implemented in src/context/AuthContext.js and stores the signed-in user in browser local storage.
3.The employee list displays 10 records per page.

# Known Limitations
1.This is a front-end demonstration and does not connect to a backend or HR database.
2.Authentication is mock-only and is not suitable for production use.
3.Employee data is local mock data, not live or server-synchronized.
