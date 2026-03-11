import React, { useState } from 'react';
import { Input, Button, Form, DatePicker, TimePicker, Select } from 'antd';
import { addLichHen, updateLichHen } from '../../../services/lichhen/lichhenService';
import type { LichHen } from '../../../services/lichhen/lichhenService';

interface FormLichHenProps {
  initialData?: LichHen;
  nhanVienOptions: { value: number; label: string }[];
  dichVuOptions: { value: number; label: string }[];
  onSuccess?: () => void;
}

const FormLichHen: React.FC<FormLichHenProps> = ({ initialData, nhanVienOptions, dichVuOptions, onSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      const lichHenData = {
        ...values,
        ngay: values.ngay.format('YYYY-MM-DD'),
        gio: values.gio.format('HH:mm'),
      };
      if (initialData) {
        await updateLichHen(initialData.id, lichHenData);
      } else {
        await addLichHen(lichHenData);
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
      initialValues={initialData || { nhanVienId: undefined, dichVuId: undefined, ngay: undefined, gio: undefined, khachHang: '' }}
      onFinish={handleSubmit}
    >
      <Form.Item 
        label="Khách hàng" 
        name="khachHang" 
        rules={[ 
          { required: true, message: 'Nhập tên khách hàng!' },
          { min: 3, message: 'Tên tối thiểu 3 ký tự!' },
          { max: 50, message: 'Tên tối đa 50 ký tự!' }
        ]}
      > 
        <Input />
      </Form.Item>
      <Form.Item 
        label="Nhân viên" 
        name="nhanVienId" 
        rules={[{ required: true, message: 'Chọn nhân viên!' }]}
      > 
        <Select options={nhanVienOptions} />
      </Form.Item>
      <Form.Item 
        label="Dịch vụ" 
        name="dichVuId" 
        rules={[{ required: true, message: 'Chọn dịch vụ!' }]}
      > 
        <Select options={dichVuOptions} />
      </Form.Item>
      <Form.Item 
        label="Ngày" 
        name="ngay" 
        rules={[{ required: true, message: 'Chọn ngày!' }]}
      > 
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item 
        label="Giờ" 
        name="gio" 
        rules={[{ required: true, message: 'Chọn giờ!' }]}
      > 
        <TimePicker format="HH:mm" style={{ width: '100%' }} />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={loading}>
        {initialData ? 'Cập nhật' : 'Đặt lịch'}
      </Button>
    </Form>
  );
};

export default FormLichHen;
