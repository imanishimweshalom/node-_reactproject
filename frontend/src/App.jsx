import React from "react";
import Home from "./Component/Home";
import Register from "./Component/Register";
import Report from "./Component/Report";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <Router>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          minHeight: "100vh",
          background: "linear-gradient(to right, #eef2f3, #dfe9f3)"
        }}
      >
        {/* 🔹 NAVBAR */}
        <nav
          style={{
            background: "linear-gradient(90deg, #4facfe, #00f2fe)",
            padding: "18px 40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "white",
              fontSize: "28px",
              fontWeight: "bold",
              letterSpacing: "1px"
            }}
          >
            My App
          </h2>

          <ul
            style={{
              listStyle: "none",
              display: "flex",
              gap: "25px",
              margin: 0,
              padding: 0
            }}
          >
            <li>
              <Link to="/" style={linkStyle}>Home</Link>
            </li>
            <li>
              <Link to="/register" style={linkStyle}>Register</Link>
            </li>
            <li>
              <Link to="/report" style={linkStyle}>Report</Link>
            </li>
          </ul>
        </nav>

        {/* 🔹 CONTENT AREA */}
        <div
          style={{
            width: "85%",
            margin: "30px auto",
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
          }}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/report" element={<Report />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

/* 🔹 Link Design */
const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "18px",
  fontWeight: "bold",
  padding: "8px 14px",
  borderRadius: "8px",
  transition: "0.3s"
};

export default App;