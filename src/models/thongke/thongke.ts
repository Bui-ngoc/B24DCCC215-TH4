export interface ThongKeNgay {
  ngay: string;
  soLuongLichHen: number;
  soLuongHoanThanh: number;
  soLuongHuy: number;
}

export interface ThongKeDoanhThuDichVu {
  dichVuId: number;
  dichVuName: string;
  soLuong: number;
  doanhThu: number;
}

export interface ThongKeDoanhThuNhanVien {
  nhanVienId: number;
  nhanVienName: string;
  soLuong: number;
  doanhThu: number;
  danhGiaTrungBinh: number;
}

export interface ThongKeStats {
  totalLichHen: number;
  completedLichHen: number;
  cancelledLichHen: number;
  totalDoanhThu: number;
}
