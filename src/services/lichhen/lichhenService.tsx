export interface LichHen {
	id: number;
	ngay: string;
	gio: string;
	nhanVienId: number;
	dichVuId: number;
	trangThai: 'cho-duyet' | 'xac-nhan' | 'hoan-thanh' | 'huy';
	khachHang: string;
}

const STORAGE_KEY = 'lichHenList';

function loadLichHenList(): LichHen[] {
	const data = localStorage.getItem(STORAGE_KEY);
	if (data) return JSON.parse(data);
	return [
		{
			id: 1,
			ngay: '2026-03-12',
			gio: '09:00',
			nhanVienId: 1,
			dichVuId: 2,
			trangThai: 'cho-duyet',
			khachHang: 'Nguyen Van A',
		},
	];
}

function saveLichHenList(list: LichHen[]) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getLichHenList(): Promise<LichHen[]> {
	return Promise.resolve(loadLichHenList());
}

export function addLichHen(lichHen: Omit<LichHen, 'id' | 'trangThai'>): Promise<LichHen> {
	const list = loadLichHenList();
	const isTrung = list.some(
		(item) =>
			item.ngay === lichHen.ngay &&
			item.gio === lichHen.gio &&
			item.nhanVienId === lichHen.nhanVienId
	);
	if (isTrung) {
		return Promise.reject('Lịch đã bị trùng!');
	}
	const newLichHen: LichHen = { ...lichHen, id: Date.now(), trangThai: 'cho-duyet' };
	const newList = [...list, newLichHen];
	saveLichHenList(newList);
	return Promise.resolve(newLichHen);
}

export function updateLichHen(id: number, lichHen: Partial<LichHen>): Promise<LichHen> {
	const list = loadLichHenList();
	const index = list.findIndex((item) => item.id === id);
	if (index === -1) return Promise.reject('Không tìm thấy lịch hẹn');
	list[index] = { ...list[index], ...lichHen };
	saveLichHenList(list);
	return Promise.resolve(list[index]);
}

export function deleteLichHen(id: number): Promise<void> {
	const list = loadLichHenList();
	const newList = list.filter((item) => item.id !== id);
	saveLichHenList(newList);
	return Promise.resolve();
}

export function updateTrangThai(id: number, trangThai: LichHen['trangThai']): Promise<LichHen> {
	const list = loadLichHenList();
	const index = list.findIndex((item) => item.id === id);
	if (index === -1) return Promise.reject('Không tìm thấy lịch hẹn');
	list[index].trangThai = trangThai;
	saveLichHenList(list);
	return Promise.resolve(list[index]);
}
