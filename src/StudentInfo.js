import React from "react";

function StudentInfo() {
  const student = {
    masv: "2210900001",
    hoten: "Phùng Khắc Đức Anh",
    lop: "K22CNTT",
    ngaysinh: "04/10/2004",
    dienthoai: "0123456789",
    email: "2210900001@stu.edu.vn",
  };

  return (
    <div>
      <h2>Thông tin sinh viên</h2>
      <ul>
        <li><b>Mã sinh viên:</b> {student.masv}</li>
        <li><b>Họ và tên:</b> {student.hoten}</li>
        <li><b>Lớp:</b> {student.lop}</li>
        <li><b>Ngày sinh:</b> {student.ngaysinh}</li>
        <li><b>Điện thoại:</b> {student.dienthoai}</li>
        <li><b>Email:</b> {student.email}</li>
      </ul>
    </div>
  );
}

export default StudentInfo;
