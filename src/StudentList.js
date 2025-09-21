import React, { useState } from "react";

function StudentList() {
  const [students, setStudents] = useState([
    {
      masv: "SV001",
      hoten: "Nguyễn Văn A",
      tuoi: 20,
      ngaysinh: "2005-01-01",
      diachi: "Hà Nội",
      dienthoai: "0123456789",
      email: "a@example.com",
    },
    {
      masv: "SV002",
      hoten: "Trần Thị B",
      tuoi: 21,
      ngaysinh: "2004-02-15",
      diachi: "Hải Phòng",
      dienthoai: "0987654321",
      email: "b@example.com",
    },
  ]);

  const [form, setForm] = useState({
    masv: "",
    hoten: "",
    tuoi: "",
    ngaysinh: "",
    diachi: "",
    dienthoai: "",
    email: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStudents([...students, form]);
    setForm({
      masv: "",
      hoten: "",
      tuoi: "",
      ngaysinh: "",
      diachi: "",
      dienthoai: "",
      email: "",
    });
  };

  return (
    <div>
      <h2>Danh sách sinh viên</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>Tuổi</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Điện thoại</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {students.map((sv, index) => (
            <tr key={index}>
              <td>{sv.masv}</td>
              <td>{sv.hoten}</td>
              <td>{sv.tuoi}</td>
              <td>{sv.ngaysinh}</td>
              <td>{sv.diachi}</td>
              <td>{sv.dienthoai}</td>
              <td>{sv.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Thêm sinh viên mới</h3>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px", maxWidth: "400px" }}>
        <input name="masv" value={form.masv} onChange={handleChange} placeholder="Mã SV" required />
        <input name="hoten" value={form.hoten} onChange={handleChange} placeholder="Họ tên" required />
        <input type="number" name="tuoi" value={form.tuoi} onChange={handleChange} placeholder="Tuổi" required />
        <input type="date" name="ngaysinh" value={form.ngaysinh} onChange={handleChange} required />
        <input name="diachi" value={form.diachi} onChange={handleChange} placeholder="Địa chỉ" required />
        <input name="dienthoai" value={form.dienthoai} onChange={handleChange} placeholder="Điện thoại" required />
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <button type="submit">Thêm mới</button>
      </form>
    </div>
  );
}

export default StudentList;
