import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentInfo from "./StudentInfo";
import StudentList from "./StudentList";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>Ứng dụng Quản lý Sinh viên</h1>
        <nav>
          <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
            <li><Link to="/">Trang chủ</Link></li>
            <li><Link to="/info">Thông tin sinh viên</Link></li>
            <li><Link to="/list">Danh sách sinh viên</Link></li>
          </ul>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<h2>Chào mừng đến với trang chủ</h2>} />
          <Route path="/info" element={<StudentInfo />} />
          <Route path="/list" element={<StudentList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
