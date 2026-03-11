import React, { useEffect, useState } from 'react';
import { Table, Button, Popconfirm, Tag } from 'antd';
import type { LichHen } from '../../../services/lichhen/lichhenService';
import { getLichHenList, deleteLichHen, updateTrangThai } from '../../../services/lichhen/lichhenService';

interface TableLichHenProps {
  onEdit?: (lichHen: LichHen) => void;
  refreshFlag?: number;
}

const statusColor: Record<LichHen['trangThai'], string> = {
  'cho-duyet': 'orange',
  'xac-nhan': 'blue',
  'hoan-thanh': 'green',
  'huy': 'red',
};

function getNhanVienName(id: number): string {
  const list = JSON.parse(localStorage.getItem('nhanVienList') || '[]');
  const nv = list.find((item: any) => item.id === id);
  return nv ? nv.ten : id;
}

function getDichVuName(id: number): string {
  const list = JSON.parse(localStorage.getItem('dichVuList') || '[]');
  const dv = list.find((item: any) => item.id === id);
  return dv ? dv.ten : id;
}

const TableLichHen: React.FC<TableLichHenProps> = ({ onEdit, refreshFlag }) => {
  const [data, setData] = useState<LichHen[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getLichHenList()
      .then(setData)
      .finally(() => setLoading(false));
  }, [refreshFlag]);

  const handleDelete = async (id: number) => {
    setLoading(true);
    await deleteLichHen(id);
    getLichHenList()
      .then(setData)
      .finally(() => setLoading(false));
  };

  const handleStatus = async (id: number, trangThai: LichHen['trangThai']) => {
    setLoading(true);
    await updateTrangThai(id, trangThai);
    getLichHenList()
      .then(setData)
      .finally(() => setLoading(false));
  };

  const columns = [
    { title: 'Khách hàng', dataIndex: 'khachHang', key: 'khachHang' },
    { title: 'Nhân viên', dataIndex: 'nhanVienId', key: 'nhanVienId', render: getNhanVienName },
    { title: 'Dịch vụ', dataIndex: 'dichVuId', key: 'dichVuId', render: getDichVuName },
    { title: 'Ngày', dataIndex: 'ngay', key: 'ngay' },
    { title: 'Giờ', dataIndex: 'gio', key: 'gio' },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      render: (trangThai: LichHen['trangThai']) => <Tag color={statusColor[trangThai]}>{trangThai}</Tag>,
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: LichHen) => (
        <>
          <Button type="link" onClick={() => onEdit && onEdit(record)}>Sửa</Button>
          <Popconfirm title="Xóa lịch hẹn này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
          <Button type="link" onClick={() => handleStatus(record.id, 'xac-nhan')}>Xác nhận</Button>
          <Button type="link" onClick={() => handleStatus(record.id, 'hoan-thanh')}>Hoàn thành</Button>
          <Button type="link" onClick={() => handleStatus(record.id, 'huy')}>Hủy</Button>
        </>
      ),
    },
  ];

  return <Table columns={columns} dataSource={data} rowKey="id" loading={loading} />;
};

export default TableLichHen;
