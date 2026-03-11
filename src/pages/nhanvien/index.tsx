import React, { useState } from 'react';
import FormNhanVien from './components/formNhanVien';
import TableNhanVien from './components/tableNhanVien';
import type { NhanVien } from '../../services/nhanvien/nhanvienService';

const NhanVienPage: React.FC = () => {
  const [editData, setEditData] = useState<NhanVien | undefined>();
  const [refreshFlag, setRefreshFlag] = useState(0);

  const handleSuccess = () => {
    setEditData(undefined);
    setRefreshFlag((f) => f + 1);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 24 }}>
      <h2>Quản lý nhân viên</h2>
      <FormNhanVien initialData={editData} onSuccess={handleSuccess} />
      <div style={{ marginTop: 32 }}>
        <TableNhanVien onEdit={setEditData} refreshFlag={refreshFlag} />
      </div>
    </div>
  );
};

export default NhanVienPage;
