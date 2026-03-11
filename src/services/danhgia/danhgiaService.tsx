import type { DanhGia } from '../../models/danhgia/danhgia';
import { getLichHenList } from '../lichhen/lichhenService';

const STORAGE_KEY = 'danhGiaList';

function loadDanhGiaList(): DanhGia[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) return JSON.parse(data);
  return [];
}

function saveDanhGiaList(list: DanhGia[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getDanhGiaList(): Promise<DanhGia[]> {
  return Promise.resolve(loadDanhGiaList());
}

export function addDanhGia(danhGia: Omit<DanhGia, 'id'>): Promise<DanhGia> {
  const list = loadDanhGiaList();
  const newDanhGia: DanhGia = { ...danhGia, id: Date.now() };
  const newList = [...list, newDanhGia];
  saveDanhGiaList(newList);
  return Promise.resolve(newDanhGia);
}

export function updateDanhGia(id: number, danhGia: Partial<DanhGia>): Promise<DanhGia> {
  const list = loadDanhGiaList();
  const index = list.findIndex((item) => item.id === id);
  if (index === -1) return Promise.reject('Không tìm thấy đánh giá');
  list[index] = { ...list[index], ...danhGia };
  saveDanhGiaList(list);
  return Promise.resolve(list[index]);
}

export function deleteDanhGia(id: number): Promise<void> {
  const list = loadDanhGiaList();
  const newList = list.filter((item) => item.id !== id);
  saveDanhGiaList(newList);
  return Promise.resolve();
}

export function addPhanHoi(id: number, phanHoi: string): Promise<DanhGia> {
  const list = loadDanhGiaList();
  const index = list.findIndex((item) => item.id === id);
  if (index === -1) return Promise.reject('Không tìm thấy đánh giá');
  list[index].phanHoi = phanHoi;
  list[index].ngayPhanHoi = new Date().toISOString().split('T')[0];
  saveDanhGiaList(list);
  return Promise.resolve(list[index]);
}

export function getAverageDanhGiaByNhanVien(nhanVienId: number): Promise<{ diem: number; soLuong: number }> {
  const list = loadDanhGiaList();
  const reviews = list.filter((item) => item.nhanVienId === nhanVienId);
  if (reviews.length === 0) return Promise.resolve({ diem: 0, soLuong: 0 });
  const totalDiem = reviews.reduce((sum, item) => sum + item.diem, 0);
  return Promise.resolve({ diem: totalDiem / reviews.length, soLuong: reviews.length });
}

export function getCompletedLichHenForRating(): Promise<Array<{ lichHenId: number; nhanVienId: number; dichVuId: number; khachHang: string; ngay: string }>> {
  return getLichHenList().then((lichHenList) => {
    const danhGiaList = loadDanhGiaList();
    const ratedIds = new Set(danhGiaList.map((dg) => dg.lichHenId));
    return lichHenList
      .filter((lh) => lh.trangThai === 'hoan-thanh' && !ratedIds.has(lh.id))
      .map((lh) => ({
        lichHenId: lh.id,
        nhanVienId: lh.nhanVienId,
        dichVuId: lh.dichVuId,
        khachHang: lh.khachHang,
        ngay: lh.ngay,
      }));
  });
}
