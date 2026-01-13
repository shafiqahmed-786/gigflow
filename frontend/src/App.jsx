import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateGig from "./pages/CreateGig";
import GigDetails from "./pages/GigDetails";



import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/create"
            element={
                <ProtectedRoute>
                <CreateGig />
                </ProtectedRoute>
            }
            />
            <Route
            path="/gigs/:id"
            element={
                <ProtectedRoute>
                <GigDetails />
                </ProtectedRoute>
            }
            />


        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
