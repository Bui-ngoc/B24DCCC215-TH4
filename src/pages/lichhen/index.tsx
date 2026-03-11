import React, { useState, useEffect } from 'react';
import FormLichHen from './components/formLichHen';
import TableLichHen from './components/tableLichHen';
import { getNhanVienList } from '../../services/nhanvien/nhanvienService';
import { getDichVuList } from '../../services/dichvu/dichvuService';
import type { LichHen } from '../../services/lichhen/lichhenService';

const LichHenPage: React.FC = () => {
  const [editData, setEditData] = useState<LichHen | undefined>();
  const [refreshFlag, setRefreshFlag] = useState(0);
  const [nhanVienOptions, setNhanVienOptions] = useState<{ value: number; label: string }[]>([]);
  const [dichVuOptions, setDichVuOptions] = useState<{ value: number; label: string }[]>([]);

  useEffect(() => {
    getNhanVienList().then((list) => setNhanVienOptions(list.map((nv) => ({ value: nv.id, label: nv.ten }))));
    getDichVuList().then((list) => setDichVuOptions(list.map((dv) => ({ value: dv.id, label: dv.ten }))));
  }, [refreshFlag]);

  const handleSuccess = () => {
    setEditData(undefined);
    setRefreshFlag((f) => f + 1);
  };

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 24 }}>
      <h2>Quản lý lịch hẹn</h2>
      <FormLichHen
        initialData={editData}
        nhanVienOptions={nhanVienOptions}
        dichVuOptions={dichVuOptions}
        onSuccess={handleSuccess}
      />
      <div style={{ marginTop: 32 }}>
        <TableLichHen onEdit={setEditData} refreshFlag={refreshFlag} />
      </div>
    </div>
  );
};

export default LichHenPage;
