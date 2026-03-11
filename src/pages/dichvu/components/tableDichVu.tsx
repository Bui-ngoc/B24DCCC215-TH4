import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm } from 'antd';
import type { DichVu } from '../../../services/dichvu/dichvuService';
import { getDichVuList, deleteDichVu } from '../../../services/dichvu/dichvuService';

interface TableDichVuProps {
  onEdit?: (dichVu: DichVu) => void;
  refreshFlag?: number;
}

const TableDichVu: React.FC<TableDichVuProps> = ({ onEdit, refreshFlag }) => {
  const [data, setData] = useState<DichVu[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getDichVuList()
      .then(setData)
      .finally(() => setLoading(false));
  }, [refreshFlag]);

  const handleDelete = async (id: number) => {
    setLoading(true);
    await deleteDichVu(id);
    getDichVuList()
      .then(setData)
      .finally(() => setLoading(false));
  };

  const columns = [
    { title: 'Tên dịch vụ', dataIndex: 'ten', key: 'ten' },
    { title: 'Giá', dataIndex: 'gia', key: 'gia', render: (gia: number) => gia.toLocaleString() },
    { title: 'Thời gian (phút)', dataIndex: 'thoiGian', key: 'thoiGian' },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: DichVu) => (
        <>
          <Button type="link" onClick={() => onEdit && onEdit(record)}>Sửa</Button>
          <Popconfirm title="Xóa dịch vụ này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />;
};

export default TableDichVu;
