import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import type { SinhVien } from './StudentApp';

type ChiTiet = SinhVien & {
  username: string;
  phone: string;
  website: string;
};

export default function ChiTietSinhVien() {
  const { id } = useParams<{ id: string }>();
  const [chiTiet, setChiTiet] = useState<ChiTiet | null>(null);
  const [dangTai, setDangTai] = useState<boolean>(true);
  const [loi, setLoi] = useState<string>('');

  useEffect(() => {
    const taiChiTiet = async () => {
      try {
        const res = await axios.get<ChiTiet>(`https://jsonplaceholder.typicode.com/users/${id}`, { timeout: 10000 });
        setChiTiet(res.data);
      } catch (err) {
        setLoi('Không lấy được chi tiết sinh viên.');
      } finally {
        setDangTai(false);
      }
    };
    taiChiTiet();
  }, [id]);

  return (
    <div>
      <h1>Chi tiết sinh viên</h1>
      <div className="card">
        {dangTai && <p>Đang tải...</p>}
        {loi && <p className="nho" style={{ color: '#fecaca' }}>{loi}</p>}

        {chiTiet && (
          <div>
            <p><b>Họ tên:</b> {chiTiet.name}</p>
            <p><b>Email:</b> {chiTiet.email}</p>
            <p><b>Username:</b> {chiTiet.username}</p>
            <p><b>Phone:</b> {chiTiet.phone}</p>
            <p>
              <b>Website:</b>{' '}
              <a href={`https://${chiTiet.website}`} target="_blank" rel="noreferrer">
                {chiTiet.website}
              </a>
            </p>

            <Link className="button" to="/sinh-vien" style={{ display: 'inline-block', marginTop: 12 }}>
              ← Quay lại danh sách
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
