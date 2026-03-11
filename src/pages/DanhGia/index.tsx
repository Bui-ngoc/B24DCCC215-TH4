import React, { useState } from 'react';
import { FormDanhGia, TableDanhGia } from './components';
import type { DanhGia } from '../../models/danhgia/danhgia';

const DanhGiaPage: React.FC = () => {
	const [editData, setEditData] = useState<DanhGia | undefined>();
	const [refreshFlag, setRefreshFlag] = useState(0);

	const handleSuccess = () => {
		setEditData(undefined);
		setRefreshFlag((f) => f + 1);
	};

	return (
		<div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
			<h2>Đánh giá dịch vụ & nhân viên</h2>
			<div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 4, marginBottom: 24 }}>
				<h3>Thêm/Sửa đánh giá</h3>
				<FormDanhGia initialData={editData} onSuccess={handleSuccess} />
			</div>
			<div style={{ marginTop: 32 }}>
				<h3>Danh sách đánh giá</h3>
				<TableDanhGia onEdit={setEditData} refreshFlag={refreshFlag} />
			</div>
		</div>
	);
};

export default DanhGiaPage;
