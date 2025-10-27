import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export type SinhVien = {
  id: number;
  name: string;
  email: string;
};

export default function UngDungSinhVien() {
  const [dsSinhVien, setDsSinhVien] = useState<SinhVien[]>([]);
  const [dangTai, setDangTai] = useState<boolean>(true);
  const [loi, setLoi] = useState<string>('');

  useEffect(() => {
    const taiDanhSach = async () => {
      try {
        const res = await axios.get<SinhVien[]>('https://jsonplaceholder.typicode.com/users', { timeout: 10000 });
        setDsSinhVien(res.data);
      } catch (err) {
        setLoi('Không lấy được danh sách sinh viên.');
      } finally {
        setDangTai(false);
      }
    };
    taiDanhSach();
  }, []);

  return (
    <div>
      <h1>Bài 2 – Danh sách sinh viên</h1>
      <div className="card">
        {dangTai && <p>Đang tải...</p>}
        {loi && <p className="nho" style={{ color: '#fecaca' }}>{loi}</p>}

        {!dangTai && !loi && (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {dsSinhVien.map((sv) => (
              <li key={sv.id} className="card">
                <div><b>Họ tên:</b> <Link to={`/sinh-vien/${sv.id}`}>{sv.name}</Link></div>
                <div><b>Email:</b> {sv.email}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
