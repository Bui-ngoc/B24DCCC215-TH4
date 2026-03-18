import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select, message, Space, Card, Tag } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { getDanhSachQuyetDinh, themQuyetDinh, suaQuyetDinh, xoaQuyetDinh } from '../../services/quyetdinhtotnghiep/quyetdinhtotnghiepService';
import { getDanhSachSoVanBang } from '../../services/sovanbang/sovanbangService';
import type { QuyetDinhTotNghiep } from '../../models/quyetdinhtotnghiep/quyetdinhtotnghiep';
import type { SoVanBang } from '../../models/sovanbang/sovanbang';

const QuanLyQuyetDinhPage: React.FC = () => {
	const [data, setData] = useState<QuyetDinhTotNghiep[]>([]);
	const [soVanBangList, setSoVanBangList] = useState<SoVanBang[]>([]);
	const [loading, setLoading] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingRecord, setEditingRecord] = useState<QuyetDinhTotNghiep | null>(null);
    const [searchText, setSearchText] = useState('');
	const [form] = Form.useForm();

	const loadData = async () => {
		setLoading(true);
		try {
			const [qdRes, svbRes] = await Promise.all([
				getDanhSachQuyetDinh(),
				getDanhSachSoVanBang()
			]);
			setData(qdRes);
			setSoVanBangList(svbRes);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => { loadData(); }, []);

	const showModal = (record?: QuyetDinhTotNghiep) => {
		if (record) {
			setEditingRecord(record);
			form.setFieldsValue({
				...record,
				ngayBanHanh: dayjs(record.ngayBanHanh)
			});
		} else {
			setEditingRecord(null);
			form.resetFields();
		}
		setIsModalOpen(true);
	};

	const handleOk = async () => {
		try {
			const values = await form.validateFields();
			const payload = {
				...values,
				ngayBanHanh: values.ngayBanHanh.format('YYYY-MM-DD')
			};
			
			setLoading(true);
			if (editingRecord) {
				await suaQuyetDinh(editingRecord.id, payload);
				message.success('Cập nhật quyết định thành công');
			} else {
				await themQuyetDinh(payload);
				message.success('Thêm mới quyết định thành công');
			}
			setIsModalOpen(false);
			loadData();
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	};

	const columns = [
		{ title: 'Số Quyết định', dataIndex: 'soQuyetDinh', key: 'soQuyetDinh', render: (text: string) => <Tag color="blue">{text}</Tag> },
		{ title: 'Ngày ban hành', dataIndex: 'ngayBanHanh', key: 'ngayBanHanh' },
		{ title: 'Trích yếu', dataIndex: 'trichYeu', key: 'trichYeu', ellipsis: true },
		{ 
			title: 'Thuộc sổ', 
			dataIndex: 'soVanBangId', 
			key: 'soVanBangId',
			render: (id: number) => soVanBangList.find(s => s.id === id)?.tenSo || `ID: ${id}`
		},
		{
			title: 'Thao tác',
			key: 'action',
			render: (_: any, record: QuyetDinhTotNghiep) => (
				<Space>
					<Button type="link" onClick={() => showModal(record)}>Sửa</Button>
					<Button type="link" danger onClick={() => {
						Modal.confirm({
							title: 'Xóa quyết định?',
							onOk: async () => { await xoaQuyetDinh(record.id); loadData(); }
						});
					}}>Xóa</Button>
				</Space>
			),
		},
	];

	return (
		<div style={{ padding: '24px' }}>
			<Card title="Danh sách Quyết định Tốt nghiệp">
				<Space style={{ marginBottom: 16 }}>
					<Input 
						placeholder="Tìm số quyết định..." 
						prefix={<SearchOutlined />} 
						onChange={e => setSearchText(e.target.value)}
					/>
					<Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>Thêm mới</Button>
				</Space>
				
				<Table 
					columns={columns} 
					dataSource={data.filter(i => i.soQuyetDinh.includes(searchText))} 
					rowKey="id" 
					loading={loading} 
				/>
			</Card>

			<Modal
				title={editingRecord ? "Sửa Quyết định" : "Thêm Quyết định Mới"}
				visible={isModalOpen}
				onOk={handleOk}
				onCancel={() => setIsModalOpen(false)}
				destroyOnClose
                forceRender
			>
				<Form form={form} layout="vertical">
					<Form.Item name="soQuyetDinh" label="Số Quyết định" rules={[{ required: true }]}>
						<Input placeholder="Ví dụ: 123/QĐ-ĐH" />
					</Form.Item>
					<Form.Item name="ngayBanHanh" label="Ngày ban hành" rules={[{ required: true }]}>
						<DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
					</Form.Item>
					<Form.Item name="soVanBangId" label="Chọn Sổ Văn Bằng" rules={[{ required: true }]}>
						<Select placeholder="Chọn sổ văn bằng liên quan">
							{soVanBangList.map(s => (
								<Select.Option key={s.id} value={s.id}>{s.tenSo} ({s.nam})</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name="trichYeu" label="Trích yếu">
						<Input.TextArea rows={3} />
					</Form.Item>
				</Form>
			</Modal>
		</div>
	);
};

export default QuanLyQuyetDinhPage;