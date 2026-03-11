export interface DichVu {
  id: number;
  ten: string;
  gia: number;
  thoiGian: number; // phút
}

const STORAGE_KEY = 'dichVuList';

function loadDichVuList(): DichVu[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) return JSON.parse(data);
  return [
    { id: 1, ten: 'Cắt tóc', gia: 100000, thoiGian: 30 },
    { id: 2, ten: 'Spa', gia: 300000, thoiGian: 60 },
  ];
}

function saveDichVuList(list: DichVu[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getDichVuList(): Promise<DichVu[]> {
  return Promise.resolve(loadDichVuList());
}

export function addDichVu(dichVu: Omit<DichVu, 'id'>): Promise<DichVu> {
  const list = loadDichVuList();
  const newDichVu: DichVu = { ...dichVu, id: Date.now() };
  const newList = [...list, newDichVu];
  saveDichVuList(newList);
  return Promise.resolve(newDichVu);
}

export function updateDichVu(id: number, dichVu: Partial<DichVu>): Promise<DichVu> {
  const list = loadDichVuList();
  const index = list.findIndex((item) => item.id === id);
  if (index === -1) return Promise.reject('Không tìm thấy dịch vụ');
  list[index] = { ...list[index], ...dichVu };
  saveDichVuList(list);
  return Promise.resolve(list[index]);
}

export function deleteDichVu(id: number): Promise<void> {
  const list = loadDichVuList();
  const newList = list.filter((item) => item.id !== id);
  saveDichVuList(newList);
  return Promise.resolve();
}
