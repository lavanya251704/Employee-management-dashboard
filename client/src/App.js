import React from 'react';
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import Employees from './pages/employees';
import EmployeeDetails from './pages/employeeDetails';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes
} from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import './App.css';

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            user
              ? <Dashboard />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/employees"
          element={
            user
              ? <Employees />
              : <Navigate to="/login" replace />
          }
        />

        <Route
          path="/employees/:id"
          element={
            user
              ? <EmployeeDetails />
              : <Navigate to="/login" replace />
          }
        />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;