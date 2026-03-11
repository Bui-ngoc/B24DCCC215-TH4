import React, { useState, useEffect } from 'react';
import { Input, Button, Form, Rate, message, Select } from 'antd';
import {
	addDanhGia,
	updateDanhGia,
	addPhanHoi,
	getCompletedLichHenForRating,
} from '../../../services/danhgia/danhgiaService';
import type { DanhGia } from '../../../models/danhgia/danhgia';

interface FormDanhGiaProps {
	initialData?: DanhGia;
	onSuccess?: () => void;
	isPhanHoi?: boolean;
}

const FormDanhGia: React.FC<FormDanhGiaProps> = ({ initialData, onSuccess, isPhanHoi = false }) => {
	const [form] = Form.useForm();
	const [loading, setLoading] = useState(false);
	const [completedLichHen, setCompletedLichHen] = useState<any[]>([]);

	useEffect(() => {
		if (!isPhanHoi && !initialData) {
			getCompletedLichHenForRating().then(setCompletedLichHen);
		}
	}, [isPhanHoi, initialData]);

	const handleLichHenChange = (lichHenId: number) => {
		const selected = completedLichHen.find((item) => item.lichHenId === lichHenId);
		if (selected) {
			form.setFieldsValue({
				nhanVienId: selected.nhanVienId,
				dichVuId: selected.dichVuId,
				khachHang: selected.khachHang,
			});
		}
	};

	const handleSubmit = async (values: any) => {
		setLoading(true);
		try {
			if (isPhanHoi) {
				await addPhanHoi(initialData!.id, values.phanHoi);
				message.success('Phản hồi thành công!');
			} else if (initialData) {
				await updateDanhGia(initialData.id, values);
				message.success('Cập nhật đánh giá thành công!');
			} else {
				await addDanhGia({
					lichHenId: values.lichHenId,
					nhanVienId: values.nhanVienId,
					dichVuId: values.dichVuId,
					khachHang: values.khachHang,
					diem: values.diem,
					nhanXet: values.nhanXet,
					ngayDanhGia: new Date().toISOString().split('T')[0],
				});
				message.success('Thêm đánh giá thành công!');
			}
			form.resetFields();
			if (onSuccess) onSuccess();
		} catch (err) {
			message.error(String(err));
		} finally {
			setLoading(false);
		}
	};

	if (isPhanHoi) {
		return (
			<Form form={form} layout='vertical' initialValues={initialData} onFinish={handleSubmit}>
				<Form.Item label='Phản hồi' name='phanHoi' rules={[{ required: true, message: 'Nhập phản hồi!' }]}>
					<Input.TextArea rows={4} />
				</Form.Item>
				<Button type='primary' htmlType='submit' loading={loading}>
					Gửi phản hồi
				</Button>
			</Form>
		);
	}

	return (
		<Form
			form={form}
			layout='vertical'
			initialValues={initialData || { diem: 5, lichHenId: '', nhanVienId: '', dichVuId: '', khachHang: '' }}
			onFinish={handleSubmit}
		>
			{!initialData && (
				<>
					<Form.Item
						label='Lịch hẹn đã hoàn thành'
						name='lichHenId'
						rules={[{ required: true, message: 'Chọn lịch hẹn!' }]}
					>
						<Select placeholder='Chọn lịch hẹn' onChange={handleLichHenChange}>
							{completedLichHen.map((item) => (
								<Select.Option key={item.lichHenId} value={item.lichHenId}>
									{item.khachHang} - {item.ngay}
								</Select.Option>
							))}
						</Select>
					</Form.Item>
					<Form.Item name='nhanVienId' hidden>
						<input />
					</Form.Item>
					<Form.Item name='dichVuId' hidden>
						<input />
					</Form.Item>
					<Form.Item name='khachHang' hidden>
						<input />
					</Form.Item>
				</>
			)}

			<Form.Item label='Đánh giá (sao)' name='diem' rules={[{ required: true, message: 'Nhập số sao!' }]}>
				<Rate />
			</Form.Item>
			<Form.Item label='Nhận xét' name='nhanXet' rules={[{ required: true, message: 'Nhập nhận xét!' }]}>
				<Input.TextArea rows={4} />
			</Form.Item>
			<Button type='primary' htmlType='submit' loading={loading}>
				{initialData ? 'Cập nhật' : 'Thêm'}
			</Button>
		</Form>
	);
};

export default FormDanhGia;
