import React, { useState } from 'react';
import { Input, InputNumber, Button, Form } from 'antd';
import { addNhanVien, updateNhanVien } from '../../../services/nhanvien/nhanvienService';
import type { NhanVien } from '../../../services/nhanvien/nhanvienService';

interface FormNhanVienProps {
  initialData?: NhanVien;
  onSuccess?: () => void;
}

const FormNhanVien: React.FC<FormNhanVienProps> = ({ initialData, onSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: Omit<NhanVien, 'id'>) => {
    setLoading(true);
    try {
      if (initialData) {
        await updateNhanVien(initialData.id, values);
      } else {
        await addNhanVien(values);
      }
      form.resetFields();
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={initialData || { ten: '', gioiHanKhach: 5, lichLamViec: [] }}
      onFinish={handleSubmit}
    >
      <Form.Item 
        label="Tên nhân viên" 
        name="ten" 
        rules={[ 
          { required: true, message: 'Nhập tên nhân viên!' },
          { min: 3, message: 'Tên tối thiểu 3 ký tự!' },
          { max: 50, message: 'Tên tối đa 50 ký tự!' }
        ]}
      > 
        <Input />
      </Form.Item>
      <Form.Item 
        label="Giới hạn khách/ngày" 
        name="gioiHanKhach" 
        rules={[ 
          { required: true, message: 'Nhập giới hạn!' },
          { type: 'number', min: 1, max: 20, message: 'Tối đa 20 khách/ngày!' }
        ]}
      > 
        <InputNumber min={1} max={20} style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item 
        label="Lịch làm việc" 
        name="lichLamViec" 
        rules={[ 
          { required: true, message: 'Nhập lịch làm việc!' },
          { min: 1, message: 'Không để trống lịch làm việc!' }
        ]}
      > 
        <Input placeholder="Ví dụ: Thứ 6: 09:00-17:00" />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={loading}>
        {initialData ? 'Cập nhật' : 'Thêm mới'}
      </Button>
    </Form>
  );
};

export default FormNhanVien;
