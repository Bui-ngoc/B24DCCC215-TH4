import { getLichHenList, type LichHen } from '../lichhen/lichhenService';
import { getNhanVienList } from '../nhanvien/nhanvienService';
import { getDichVuList } from '../dichvu/dichvuService';
import { getDanhGiaList } from '../danhgia/danhgiaService';
import type {
	ThongKeNgay,
	ThongKeDoanhThuDichVu,
	ThongKeDoanhThuNhanVien,
	ThongKeStats,
} from '../../models/thongke/thongke';

export async function getThongKeNgay(startDate: string, endDate: string): Promise<ThongKeNgay[]> {
	const lichHenList = await getLichHenList();

	// Group by date
	const grouped: { [key: string]: LichHen[] } = {};
	lichHenList.forEach((lh) => {
		if (lh.ngay >= startDate && lh.ngay <= endDate) {
			if (!grouped[lh.ngay]) grouped[lh.ngay] = [];
			grouped[lh.ngay].push(lh);
		}
	});

	// Convert to array
	const result: ThongKeNgay[] = Object.entries(grouped).map(([ngay, items]) => ({
		ngay,
		soLuongLichHen: items.length,
		soLuongHoanThanh: items.filter((item) => item.trangThai === 'hoan-thanh').length,
		soLuongHuy: items.filter((item) => item.trangThai === 'huy').length,
	}));

	return result.sort((a, b) => a.ngay.localeCompare(b.ngay));
}

export async function getThongKeThang(year: number, month: number): Promise<ThongKeNgay[]> {
	const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
	const lastDay = new Date(year, month, 0).getDate();
	const endDate = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
	return getThongKeNgay(startDate, endDate);
}

export async function getThongKeDoanhThuDichVu(startDate: string, endDate: string): Promise<ThongKeDoanhThuDichVu[]> {
	const lichHenList = await getLichHenList();
	const dichVuList = await getDichVuList();

	// Filter completed appointments in date range
	const completedLichHen = lichHenList.filter(
		(lh) => lh.trangThai === 'hoan-thanh' && lh.ngay >= startDate && lh.ngay <= endDate,
	);

	// Group by service
	const grouped: { [key: number]: LichHen[] } = {};
	completedLichHen.forEach((lh) => {
		if (!grouped[lh.dichVuId]) grouped[lh.dichVuId] = [];
		grouped[lh.dichVuId].push(lh);
	});

	// Calculate revenue
	const result: ThongKeDoanhThuDichVu[] = Object.entries(grouped).map(([dichVuIdStr, items]) => {
		const dichVuId = parseInt(dichVuIdStr);
		const dichVu = dichVuList.find((dv) => dv.id === dichVuId);
		const gia = dichVu?.gia || 0;
		return {
			dichVuId,
			dichVuName: dichVu?.ten || 'Unknown',
			soLuong: items.length,
			doanhThu: items.length * gia,
		};
	});

	return result.sort((a, b) => b.doanhThu - a.doanhThu);
}

export async function getThongKeDoanhThuNhanVien(
	startDate: string,
	endDate: string,
): Promise<ThongKeDoanhThuNhanVien[]> {
	const lichHenList = await getLichHenList();
	const nhanVienList = await getNhanVienList();
	const dichVuList = await getDichVuList();
	const danhGiaList = await getDanhGiaList();

	// Filter completed appointments in date range
	const completedLichHen = lichHenList.filter(
		(lh) => lh.trangThai === 'hoan-thanh' && lh.ngay >= startDate && lh.ngay <= endDate,
	);

	// Group by employee
	const grouped: { [key: number]: LichHen[] } = {};
	completedLichHen.forEach((lh) => {
		if (!grouped[lh.nhanVienId]) grouped[lh.nhanVienId] = [];
		grouped[lh.nhanVienId].push(lh);
	});

	// Calculate revenue and rating
	const result: ThongKeDoanhThuNhanVien[] = Object.entries(grouped).map(([nhanVienIdStr, items]) => {
		const nhanVienId = parseInt(nhanVienIdStr);
		const nhanVien = nhanVienList.find((nv) => nv.id === nhanVienId);
		const doanhThu = items.reduce((sum, item) => {
			const dichVu = dichVuList.find((dv) => dv.id === item.dichVuId);
			return sum + (dichVu?.gia || 0);
		}, 0);

		const ratings = danhGiaList.filter((dg) => dg.nhanVienId === nhanVienId);
		const danhGiaTrungBinh = ratings.length > 0 ? ratings.reduce((sum, dg) => sum + dg.diem, 0) / ratings.length : 0;

		return {
			nhanVienId,
			nhanVienName: nhanVien?.ten || 'Unknown',
			soLuong: items.length,
			doanhThu,
			danhGiaTrungBinh,
		};
	});

	return result.sort((a, b) => b.doanhThu - a.doanhThu);
}

export async function getThongKeStats(startDate: string, endDate: string): Promise<ThongKeStats> {
	const lichHenList = await getLichHenList();
	const dichVuList = await getDichVuList();

	const filtered = lichHenList.filter((lh) => lh.ngay >= startDate && lh.ngay <= endDate);
	const completed = filtered.filter((lh) => lh.trangThai === 'hoan-thanh');

	const totalDoanhThu = completed.reduce((sum, lh) => {
		const dichVu = dichVuList.find((dv) => dv.id === lh.dichVuId);
		return sum + (dichVu?.gia || 0);
	}, 0);

	return {
		totalLichHen: filtered.length,
		completedLichHen: completed.length,
		cancelledLichHen: filtered.filter((lh) => lh.trangThai === 'huy').length,
		totalDoanhThu,
	};
}
