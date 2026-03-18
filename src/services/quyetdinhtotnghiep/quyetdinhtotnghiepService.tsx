import type { QuyetDinhTotNghiep } from '../../models/quyetdinhtotnghiep/quyetdinhtotnghiep';

let mockQuyetDinhList: QuyetDinhTotNghiep[] = [
	{
		id: 1,
		soQuyetDinh: 'QĐ001',
		ngayBanHanh: '2026-03-01',
		trichYeu: 'Quyết định tốt nghiệp đợt 1',
		soVanBangId: 1,
	},
];

export async function getDanhSachQuyetDinh(): Promise<QuyetDinhTotNghiep[]> {
	return [...mockQuyetDinhList];
}

export async function themQuyetDinh(data: Partial<QuyetDinhTotNghiep>): Promise<QuyetDinhTotNghiep> {
	const newItem: QuyetDinhTotNghiep = {
		...data,
		id: Date.now(),
        soVanBangId: Number(data.soVanBangId), // Ép kiểu để tránh lỗi mapping
	} as QuyetDinhTotNghiep;
	mockQuyetDinhList = [...mockQuyetDinhList, newItem];
	return newItem;
}

export async function suaQuyetDinh(id: number, data: Partial<QuyetDinhTotNghiep>): Promise<QuyetDinhTotNghiep> {
	mockQuyetDinhList = mockQuyetDinhList.map(qd => 
        Number(qd.id) === Number(id) ? { ...qd, ...data, soVanBangId: Number(data.soVanBangId) } : qd
    );
	return mockQuyetDinhList.find(qd => qd.id === id)!;
}

export async function xoaQuyetDinh(id: number): Promise<void> {
	mockQuyetDinhList = mockQuyetDinhList.filter(qd => Number(qd.id) !== Number(id));
}