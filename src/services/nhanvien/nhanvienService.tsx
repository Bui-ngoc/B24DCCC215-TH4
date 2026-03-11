export interface NhanVien {
  id: number;
  ten: string;
  gioiHanKhach: number;
  lichLamViec: string[]; // Ví dụ: ['Thứ 6: 09:00-17:00']
}

const STORAGE_KEY = 'nhanVienList';

function loadNhanVienList(): NhanVien[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) return JSON.parse(data);
  return [
    { id: 1, ten: 'Nguyen Van B', gioiHanKhach: 5, lichLamViec: ['Thứ 6: 09:00-17:00'] },
  ];
}

function saveNhanVienList(list: NhanVien[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getNhanVienList(): Promise<NhanVien[]> {
  return Promise.resolve(loadNhanVienList());
}

export function addNhanVien(nhanVien: Omit<NhanVien, 'id'>): Promise<NhanVien> {
  const list = loadNhanVienList();
  const newNhanVien: NhanVien = { ...nhanVien, id: Date.now() };
  const newList = [...list, newNhanVien];
  saveNhanVienList(newList);
  return Promise.resolve(newNhanVien);
}

export function updateNhanVien(id: number, nhanVien: Partial<NhanVien>): Promise<NhanVien> {
  const list = loadNhanVienList();
  const index = list.findIndex((item) => item.id === id);
  if (index === -1) return Promise.reject('Không tìm thấy nhân viên');
  list[index] = { ...list[index], ...nhanVien };
  saveNhanVienList(list);
  return Promise.resolve(list[index]);
}

export function deleteNhanVien(id: number): Promise<void> {
  const list = loadNhanVienList();
  const newList = list.filter((item) => item.id !== id);
  saveNhanVienList(newList);
  return Promise.resolve();
}
