import React, { useState } from 'react';
import axios from 'axios';

type DieuKienHienTai = {
  temp_C: string;                          
  weatherDesc: { value: string }[];       
};

type WttrPhanHoi = {
  current_condition: DieuKienHienTai[];
};

/** Bai 1: Ung dung thoi tiet */
export default function UngDungThoiTiet() {
  const [thanhPho, setThanhPho] = useState<string>('Hanoi');
  const [dangTai, setDangTai] = useState<boolean>(false);
  const [loi, setLoi] = useState<string>('');
  const [duLieu, setDuLieu] = useState<WttrPhanHoi | null>(null);

  const xemThoiTiet = async () => {
    if (!thanhPho.trim()) return;
    setDangTai(true);
    setLoi('');
    setDuLieu(null);
    try {
      const url = `https://wttr.in/${encodeURIComponent(thanhPho)}?format=j1`;
      const res = await axios.get<WttrPhanHoi>(url, { timeout: 10000 });
      setDuLieu(res.data);
    } catch (err) {
      setLoi('Không lấy được dữ liệu. Thử tên thành phố khác nhé.');
    } finally {
      setDangTai(false);
    }
  };

  const nhietDo = duLieu?.current_condition?.[0]?.temp_C;
  const moTa = duLieu?.current_condition?.[0]?.weatherDesc?.[0]?.value;

  return (
    <div>
      <h1>Bài 1 – Ứng dụng thời tiết</h1>
      <div className="card">
        <div className="flex" style={{ marginBottom: 12 }}>
          <input
            className="input"
            placeholder="Nhập tên thành phố (vd: Hanoi, Ho Chi Minh)"
            value={thanhPho}
            onChange={(e) => setThanhPho(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && xemThoiTiet()}
          />
          <button className="button" onClick={xemThoiTiet} disabled={dangTai}>
            {dangTai ? 'Đang tải...' : 'Xem thời tiết'}
          </button>
        </div>

        {loi && <p className="nho" style={{ color: '#fecaca' }}>{loi}</p>}

        {duLieu && (
          <div>
            <p><b>Thành phố:</b> {thanhPho}</p>
            <p><b>Nhiệt độ:</b> {nhietDo} °C</p>
            <p><b>Tình trạng:</b> {moTa}</p>
          </div  >
        )}

        {!duLieu && !loi && !dangTai && (
          <p className="nho">Gợi ý: thử <i>Danang</i> hoặc <i>Tokyo</i>.</p>
        )}
      </div>
    </div>
  );
}
