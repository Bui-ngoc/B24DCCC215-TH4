import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm } from 'antd';
import type { NhanVien } from '../../../services/nhanvien/nhanvienService';
import { getNhanVienList, deleteNhanVien } from '../../../services/nhanvien/nhanvienService';

interface TableNhanVienProps {
  onEdit?: (nhanVien: NhanVien) => void;
  refreshFlag?: number;
}

const TableNhanVien: React.FC<TableNhanVienProps> = ({ onEdit, refreshFlag }) => {
  const [data, setData] = useState<NhanVien[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getNhanVienList()
      .then(setData)
      .finally(() => setLoading(false));
  }, [refreshFlag]);

  const handleDelete = async (id: number) => {
    setLoading(true);
    await deleteNhanVien(id);
    getNhanVienList()
      .then(setData)
      .finally(() => setLoading(false));
  };

  const columns = [
    { title: 'Tên nhân viên', dataIndex: 'ten', key: 'ten' },
    { title: 'Giới hạn khách/ngày', dataIndex: 'gioiHanKhach', key: 'gioiHanKhach' },
    { 
      title: 'Lịch làm việc', 
      dataIndex: 'lichLamViec', 
      key: 'lichLamViec', 
      render: (lichLamViec: any) => Array.isArray(lichLamViec) ? lichLamViec.join(', ') : (lichLamViec || '')
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: NhanVien) => (
        <>
          <Button type="link" onClick={() => onEdit && onEdit(record)}>Sửa</Button>
          <Popconfirm title="Xóa nhân viên này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />;
};

export default TableNhanVien;
