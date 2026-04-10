import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Home from "./pages/home";
import Cars from "./pages/Cars";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import About from "./pages/AboutSection";

import ProtectedRoute from "./components/ProtectedRoute";

/* Admin Pages */
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AdminCars from "./pages/admin/AdminCars";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>

          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />

          {/* USER PROTECTED PAGE */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          {/* ADMIN ROUTES */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            {/* default admin page */}
            <Route index element={<Dashboard />} />

            {/* admin pages */}
            <Route path="cars" element={<AdminCars />} />
          </Route>

        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  );
};

export default App;