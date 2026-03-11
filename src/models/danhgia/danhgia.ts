export interface DanhGia {
  id: number;
  lichHenId: number;
  nhanVienId: number;
  dichVuId: number;
  khachHang: string;
  diem: number; // 1-5 stars
  nhanXet: string; // Customer's review
  ngayDanhGia: string; // ISO date string
  phanHoi?: string; // Employee's response
  ngayPhanHoi?: string; // ISO date string
}
