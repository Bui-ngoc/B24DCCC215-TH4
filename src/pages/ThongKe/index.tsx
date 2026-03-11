import React, { useState, useEffect } from 'react';
import { Card, Row, Col, DatePicker, Button, Table, Statistic, Space, Empty } from 'antd';
import { DollarOutlined, CheckCircleOutlined } from '@ant-design/icons';
import moment from 'moment';
import {
	getThongKeNgay,
	getThongKeDoanhThuDichVu,
	getThongKeDoanhThuNhanVien,
	getThongKeStats,
} from '../../services/thongke/thongkeService';
import type {
	ThongKeNgay,
	ThongKeDoanhThuDichVu,
	ThongKeDoanhThuNhanVien,
	ThongKeStats,
} from '../../models/thongke/thongke';

const ThongKePage: React.FC = () => {
	const [startDate, setStartDate] = useState<string>(moment().subtract(30, 'days').format('YYYY-MM-DD'));
	const [endDate, setEndDate] = useState<string>(moment().format('YYYY-MM-DD'));
	const [thongKeNgay, setThongKeNgay] = useState<ThongKeNgay[]>([]);
	const [doanhThuDichVu, setDoanhThuDichVu] = useState<ThongKeDoanhThuDichVu[]>([]);
	const [doanhThuNhanVien, setDoanhThuNhanVien] = useState<ThongKeDoanhThuNhanVien[]>([]);
	const [stats, setStats] = useState<ThongKeStats | null>(null);
	const [loading, setLoading] = useState(false);

	const loadData = async () => {
		setLoading(true);
		try {
			const [ngay, dichVu, nhanVien, statsData] = await Promise.all([
				getThongKeNgay(startDate, endDate),
				getThongKeDoanhThuDichVu(startDate, endDate),
				getThongKeDoanhThuNhanVien(startDate, endDate),
				getThongKeStats(startDate, endDate),
			]);
			setThongKeNgay(ngay);
			setDoanhThuDichVu(dichVu);
			setDoanhThuNhanVien(nhanVien);
			setStats(statsData);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		loadData();
	}, []);

	const columns1: any = [
		{
			title: 'Ngày',
			dataIndex: 'ngay',
			key: 'ngay',
		},
		{
			title: 'Tổng lịch hẹn',
			dataIndex: 'soLuongLichHen',
			key: 'soLuongLichHen',
		},
		{
			title: 'Hoàn thành',
			dataIndex: 'soLuongHoanThanh',
			key: 'soLuongHoanThanh',
			render: (text: number) => <span style={{ color: 'green' }}>{text}</span>,
		},
		{
			title: 'Hủy',
			dataIndex: 'soLuongHuy',
			key: 'soLuongHuy',
			render: (text: number) => <span style={{ color: 'red' }}>{text}</span>,
		},
	];

	const columns2: any = [
		{
			title: 'Dịch vụ',
			dataIndex: 'dichVuName',
			key: 'dichVuName',
		},
		{
			title: 'Số lượng',
			dataIndex: 'soLuong',
			key: 'soLuong',
		},
		{
			title: 'Doanh thu',
			dataIndex: 'doanhThu',
			key: 'doanhThu',
			render: (text: number) => <span>{text.toLocaleString('vi-VN')} đ</span>,
		},
	];

	const columns3: any = [
		{
			title: 'Nhân viên',
			dataIndex: 'nhanVienName',
			key: 'nhanVienName',
		},
		{
			title: 'Số lượng',
			dataIndex: 'soLuong',
			key: 'soLuong',
		},
		{
			title: 'Doanh thu',
			dataIndex: 'doanhThu',
			key: 'doanhThu',
			render: (text: number) => <span>{text.toLocaleString('vi-VN')} đ</span>,
		},
		{
			title: 'Đánh giá TB',
			dataIndex: 'danhGiaTrungBinh',
			key: 'danhGiaTrungBinh',
			render: (text: number) => <span>{text > 0 ? text.toFixed(1) + ' ⭐' : 'N/A'}</span>,
		},
	];

	return (
		<div style={{ padding: 24 }}>
			<h2>📊 Thống kê & Báo cáo</h2>

			<Card style={{ marginBottom: 24 }}>
				<Space>
					<DatePicker
						value={moment(startDate)}
						onChange={(date) => setStartDate(date?.format('YYYY-MM-DD') || startDate)}
					/>
					<DatePicker value={moment(endDate)} onChange={(date) => setEndDate(date?.format('YYYY-MM-DD') || endDate)} />
					<Button type='primary' onClick={loadData} loading={loading}>
						Tải dữ liệu
					</Button>
				</Space>
			</Card>

			{stats && (
				<Row gutter={16} style={{ marginBottom: 24 }}>
					<Col xs={24} sm={12} lg={6}>
						<Card>
							<Statistic title='Tổng lịch hẹn' value={stats.totalLichHen} prefix={<CheckCircleOutlined />} />
						</Card>
					</Col>
					<Col xs={24} sm={12} lg={6}>
						<Card>
							<Statistic title='Hoàn thành' value={stats.completedLichHen} valueStyle={{ color: '#52c41a' }} />
						</Card>
					</Col>
					<Col xs={24} sm={12} lg={6}>
						<Card>
							<Statistic title='Hủy' value={stats.cancelledLichHen} valueStyle={{ color: '#ff4d4f' }} />
						</Card>
					</Col>
					<Col xs={24} sm={12} lg={6}>
						<Card>
							<Statistic
								title='Tổng doanh thu'
								value={stats.totalDoanhThu}
								prefix={<DollarOutlined />}
								suffix='đ'
								valueStyle={{ color: '#1890ff' }}
							/>
						</Card>
					</Col>
				</Row>
			)}

			<Card title='📅 Thống kê lịch hẹn theo ngày' style={{ marginBottom: 24 }}>
				{thongKeNgay.length > 0 ? (
					<Table columns={columns1} dataSource={thongKeNgay} rowKey='ngay' pagination={{ pageSize: 15 }} />
				) : (
					<Empty description='Không có dữ liệu' />
				)}
			</Card>

			<Card title='🛍️ Doanh thu theo dịch vụ' style={{ marginBottom: 24 }}>
				{doanhThuDichVu.length > 0 ? (
					<Table columns={columns2} dataSource={doanhThuDichVu} rowKey='dichVuId' pagination={false} />
				) : (
					<Empty description='Không có dữ liệu' />
				)}
			</Card>

			<Card title='👥 Doanh thu theo nhân viên'>
				{doanhThuNhanVien.length > 0 ? (
					<Table columns={columns3} dataSource={doanhThuNhanVien} rowKey='nhanVienId' pagination={false} />
				) : (
					<Empty description='Không có dữ liệu' />
				)}
			</Card>
		</div>
	);
};

export default ThongKePage;
