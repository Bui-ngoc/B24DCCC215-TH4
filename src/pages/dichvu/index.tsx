import React, { useState } from 'react';
import FormDichVu from './components/formDichVu';
import TableDichVu from './components/tableDichVu';
import type { DichVu } from '../../services/dichvu/dichvuService';

const DichVuPage: React.FC = () => {
  const [editData, setEditData] = useState<DichVu | undefined>();
  const [refreshFlag, setRefreshFlag] = useState(0);

  const handleSuccess = () => {
    setEditData(undefined);
    setRefreshFlag((f) => f + 1);
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Quản lý dịch vụ</h2>
      <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 2px 8px #f0f1f2', padding: 24 }}>
        <FormDichVu initialData={editData} onSuccess={handleSuccess} />
      </div>
      <div style={{ marginTop: 32 }}>
        <TableDichVu onEdit={setEditData} refreshFlag={refreshFlag} />
      </div>
    </div>
  );
};

export default DichVuPage;
