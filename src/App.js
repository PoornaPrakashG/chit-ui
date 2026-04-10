import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Member from "./pages/Member";
import Payment from "./pages/Payment";

import GroupList from "./pages/groups/GroupList";
import GroupForm from "./pages/groups/GroupForm";

import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Groups */}
        <Route
          path="/groups"
          element={
            <ProtectedRoute>
              <GroupList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/groups/add"
          element={
            <ProtectedRoute>
              <GroupForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/groups/edit/:id"
          element={
            <ProtectedRoute>
              <GroupForm />
            </ProtectedRoute>
          }
        />

        {/* Members */}
        <Route
          path="/members"
          element={
            <ProtectedRoute>
              <Member />
            </ProtectedRoute>
          }
        />

        {/* Payments */}
        <Route
          path="/payments"
          element={
            <ProtectedRoute>
              <Payment />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}