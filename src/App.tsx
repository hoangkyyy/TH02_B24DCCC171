import React from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import UngDungThoiTiet from './features/weather/WeatherApp';
import UngDungSinhVien from './features/students/StudentApp';
import ChiTietSinhVien from './features/students/StudentDetail';
import UngDungTinTuc from './features/news/NewsApp';

/**
 * App chinh: dieu huong 3 bai theo yeu cau de
 */
export default function App() {
  return (
    <div className="container">
      <nav className="nav">
        <NavLink to="/thoi-tiet">Bài 1: Thời tiết</NavLink>
        <NavLink to="/sinh-vien">Bài 2: Sinh viên</NavLink>
        <NavLink to="/tin-tuc">Bài 3: Tin tức</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/thoi-tiet" replace />} />
        {/* Bai 1 */}
        <Route path="/thoi-tiet" element={<UngDungThoiTiet />} />
        {/* Bai 2 */}
        <Route path="/sinh-vien" element={<UngDungSinhVien />} />
        <Route path="/sinh-vien/:id" element={<ChiTietSinhVien />} />
        {/* Bai 3 */}
        <Route path="/tin-tuc" element={<UngDungTinTuc />} />
      </Routes>
    </div>
  );
}
