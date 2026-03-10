import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Header from "./components/Header";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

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