import { BrowserRouter, Route, Routes } from "react-router-dom";
import Goals from "./components/Goals";
import Home from "./components/Home";
import Income from "./components/Income";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Signup from "./components/Signup";
import Summary from "./components/Summary";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route path="/income" element={
          <ProtectedRoute><Income /></ProtectedRoute>
        } />

        <Route path="/goals" element={
          <ProtectedRoute><Goals /></ProtectedRoute>
        } />

        <Route path="/summary" element={
          <ProtectedRoute><Summary /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
