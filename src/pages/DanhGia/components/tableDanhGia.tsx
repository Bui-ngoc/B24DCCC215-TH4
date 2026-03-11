import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Space, Rate, Empty, message, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, CheckOutlined } from '@ant-design/icons';
import { getDanhGiaList, deleteDanhGia, getAverageDanhGiaByNhanVien } from '../../../services/danhgia/danhgiaService';
import { getNhanVienList } from '../../../services/nhanvien/nhanvienService';
import { getDichVuList } from '../../../services/dichvu/dichvuService';
import FormDanhGia from './formDanhGia';
import type { DanhGia } from '../../../models/danhgia/danhgia';
import type { NhanVien } from '../../../services/nhanvien/nhanvienService';
import type { DichVu } from '../../../services/dichvu/dichvuService';

const TableDanhGia: React.FC<{ onEdit?: (data: DanhGia) => void; refreshFlag: number }> = ({ onEdit, refreshFlag }) => {
	const [data, setData] = useState<DanhGia[]>([]);
	const [nhanVienMap, setNhanVienMap] = useState<{ [key: number]: NhanVien }>({});
	const [dichVuMap, setDichVuMap] = useState<{ [key: number]: DichVu }>({});
	const [loading, setLoading] = useState(false);
	const [phanHoiModalVisible, setPhanHoiModalVisible] = useState(false);
	const [selectedDanhGia, setSelectedDanhGia] = useState<DanhGia | null>(null);
	const [averageRatings, setAverageRatings] = useState<{ [key: number]: number }>({});

	useEffect(() => {
		loadData();
	}, [refreshFlag]);

	const loadData = async () => {
		setLoading(true);
		try {
			const [danhGiaList, nhanVienList, dichVuList] = await Promise.all([
				getDanhGiaList(),
				getNhanVienList(),
				getDichVuList(),
			]);
			setData(danhGiaList);
			setNhanVienMap(Object.fromEntries(nhanVienList.map((nv) => [nv.id, nv])));
			setDichVuMap(Object.fromEntries(dichVuList.map((dv) => [dv.id, dv])));

			const avgMap: { [key: number]: number } = {};
			for (const nhanVien of nhanVienList) {
				const avg = await getAverageDanhGiaByNhanVien(nhanVien.id);
				avgMap[nhanVien.id] = Math.round(avg.diem * 10) / 10;
			}
			setAverageRatings(avgMap);
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (id: number) => {
		if (window.confirm('Bạn chắc chắn muốn xóa?')) {
			try {
				await deleteDanhGia(id);
				message.success('Xóa thành công!');
				loadData();
			} catch (err) {
				message.error(String(err));
			}
		}
	};

	const columns: any = [
		{ title: 'Khách hàng', dataIndex: 'khachHang', key: 'khachHang' },
		{
			title: 'Nhân viên',
			dataIndex: 'nhanVienId',
			key: 'nhanVienId',
			render: (id: number) => nhanVienMap[id]?.ten || 'N/A',
		},
		{ title: 'Dịch vụ', dataIndex: 'dichVuId', key: 'dichVuId', render: (id: number) => dichVuMap[id]?.ten || 'N/A' },
		{ title: 'Đánh giá', dataIndex: 'diem', key: 'diem', render: (d: number) => <Rate disabled value={d} /> },
		{
			title: 'Nhận xét',
			dataIndex: 'nhanXet',
			key: 'nhanXet',
			render: (t: string) => <span title={t}>{t.substring(0, 30)}...</span>,
		},
		{ title: 'Ngày đánh giá', dataIndex: 'ngayDanhGia', key: 'ngayDanhGia' },
		{
			title: 'Phản hồi',
			dataIndex: 'phanHoi',
			key: 'phanHoi',
			render: (p: string, r: DanhGia) =>
				p ? (
					<Tag color='green'>
						<CheckOutlined /> Đã phản hồi
					</Tag>
				) : (
					<Button
						type='primary'
						size='small'
						onClick={() => {
							setSelectedDanhGia(r);
							setPhanHoiModalVisible(true);
						}}
					>
						Phản hồi
					</Button>
				),
		},
		{
			title: 'Hành động',
			key: 'action',
			render: (_: any, r: DanhGia) => (
				<Space size='small'>
					<Button icon={<EditOutlined />} size='small' onClick={() => onEdit?.(r)}>
						Sửa
					</Button>
					<Button danger icon={<DeleteOutlined />} size='small' onClick={() => handleDelete(r.id)}>
						Xóa
					</Button>
				</Space>
			),
		},
	];

	return (
		<>
			<div style={{ marginBottom: 24 }}>
				<h3>📊 Đánh giá trung bình theo nhân viên</h3>
				{Object.entries(averageRatings).length > 0 ? (
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
						{Object.entries(averageRatings).map(([nv, avg]) => (
							<div
								key={nv}
								style={{ border: '1px solid #f0f0f0', padding: 16, borderRadius: 8, background: '#fafafa' }}
							>
								<p style={{ marginBottom: 8 }}>
									<strong>{nhanVienMap[parseInt(nv)]?.ten}</strong>
								</p>
								<Rate disabled value={avg} />
								<p style={{ marginTop: 8, fontSize: 14 }}>
									<strong>{avg.toFixed(1)}</strong> / 5
								</p>
							</div>
						))}
					</div>
				) : (
					<Empty description='Chưa có đánh giá' />
				)}
			</div>
			<h3>📝 Danh sách đánh giá</h3>
			<Table columns={columns} dataSource={data} loading={loading} rowKey='id' pagination={{ pageSize: 10 }} />
			<Modal
				title='Phản hồi đánh giá'
				visible={phanHoiModalVisible}
				onCancel={() => setPhanHoiModalVisible(false)}
				footer={null}
			>
				{selectedDanhGia && (
					<div>
						<p>
							<strong>Khách hàng:</strong> {selectedDanhGia.khachHang}
						</p>
						<p>
							<strong>Nhân viên:</strong> {nhanVienMap[selectedDanhGia.nhanVienId]?.ten}
						</p>
						<p>
							<strong>Dịch vụ:</strong> {dichVuMap[selectedDanhGia.dichVuId]?.ten}
						</p>
						<p>
							<strong>Đánh giá:</strong> <Rate disabled value={selectedDanhGia.diem} />
						</p>
						<p>
							<strong>Nhận xét:</strong> {selectedDanhGia.nhanXet}
						</p>
						{selectedDanhGia.phanHoi ? (
							<>
								<p>
									<strong>Phản hồi:</strong> {selectedDanhGia.phanHoi}
								</p>
								<p>
									<strong>Ngày phản hồi:</strong> {selectedDanhGia.ngayPhanHoi}
								</p>
							</>
						) : (
							<FormDanhGia
								initialData={selectedDanhGia}
								isPhanHoi={true}
								onSuccess={() => {
									setPhanHoiModalVisible(false);
									loadData();
								}}
							/>
						)}
					</div>
				)}
			</Modal>
		</>
	);
};

export default TableDanhGia;
