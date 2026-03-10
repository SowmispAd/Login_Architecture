import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";

import Header from "./components/layout/Header.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {

  return (

    <BrowserRouter>

      <AuthProvider>

        <Header />

        <Routes>

          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<Dashboard />} />

        </Routes>

      </AuthProvider>

    </BrowserRouter>

  );
}

export default App;