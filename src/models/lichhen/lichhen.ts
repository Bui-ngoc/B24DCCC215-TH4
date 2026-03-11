export interface lichhen {
  id: number;
  ngay: string;
  gio: string;
  nhanVienId: number;
  dichVuId: number;
  trangThai: 'cho-duyet' | 'xac-nhan' | 'hoan-thanh' | 'huy';
  khachHang: string;
}