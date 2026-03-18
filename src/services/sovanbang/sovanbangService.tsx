import type { SoVanBang } from '../../models/sovanbang/sovanbang';

// Mock data 
let mockSoVanBangList: SoVanBang[] = [
	{
		id: 1,
		tenSo: 'Sổ năm 2026',
		nam: 2026,
		soVaoSoHienTai: 1,
		ngayMoSo: '2026-03-01',
		trangThai: 'dangMo',
	},
];

export async function getDanhSachSoVanBang(): Promise<SoVanBang[]> {
	return [...mockSoVanBangList];
}

export async function themSoVanBang(data: Partial<SoVanBang>): Promise<SoVanBang> {
	const newSo: SoVanBang = {
		id: Date.now(), 
		tenSo: data.tenSo || '',
		nam: Number(data.nam),
		soVaoSoHienTai: 1,
		ngayMoSo: new Date().toISOString(),
		trangThai: 'dangMo',
	};
	mockSoVanBangList = [...mockSoVanBangList, newSo]; 
	return newSo;
}

export async function suaSoVanBang(id: number, data: Partial<SoVanBang>): Promise<SoVanBang> {
    const numericId = Number(id);
    mockSoVanBangList = mockSoVanBangList.map(s => 
        Number(s.id) === numericId ? { ...s, ...data } : s
    );
    return mockSoVanBangList.find(s => Number(s.id) === numericId)!;
}

export async function xoaSoVanBang(id: number): Promise<void> {
    const numericId = Number(id);
    mockSoVanBangList = mockSoVanBangList.filter(s => Number(s.id) !== numericId);
}

export async function dongSoVanBang(id: number): Promise<void> {
	mockSoVanBangList = mockSoVanBangList.map(s => s.id === id ? { ...s, trangThai: 'daDong' } : s);
}

export async function moSoVanBang(nam: number, tenSo: string): Promise<SoVanBang> {
	mockSoVanBangList = mockSoVanBangList.map(s => (Number(s.nam) === Number(nam) && s.trangThai === 'dangMo' ? { ...s, trangThai: 'daDong' } : s));
	const newSo: SoVanBang = {
		id: Date.now(),
		tenSo,
		nam,
		soVaoSoHienTai: 1,
		ngayMoSo: new Date().toISOString(),
		trangThai: 'dangMo',
	};
	mockSoVanBangList = [...mockSoVanBangList, newSo];
	return newSo;
}
export async function updateTrangThaiSo(id: number, trangThai: 'dangMo' | 'daDong'): Promise<void> {
    mockSoVanBangList = mockSoVanBangList.map(s => 
        s.id === id ? { ...s, trangThai } : s
    );
}

