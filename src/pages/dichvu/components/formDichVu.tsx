import React, { useState } from 'react';
import { Input, InputNumber, Button, Form } from 'antd';
import { addDichVu, updateDichVu } from '../../../services/dichvu/dichvuService';
import type { DichVu } from '../../../services/dichvu/dichvuService';

interface FormDichVuProps {
  initialData?: DichVu;
  onSuccess?: () => void;
}

const FormDichVu: React.FC<FormDichVuProps> = ({ initialData, onSuccess }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: Omit<DichVu, 'id'>) => {
    setLoading(true);
    try {
      if (initialData) {
        await updateDichVu(initialData.id, values);
      } else {
        await addDichVu(values);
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
      initialValues={initialData || { ten: '', gia: 0, thoiGian: 30 }}
      onFinish={handleSubmit}
    >
      <Form.Item 
        label="Tên dịch vụ" 
        name="ten" 
        rules={[ 
          { required: true, message: 'Nhập tên dịch vụ!' },
          { min: 3, message: 'Tên dịch vụ tối thiểu 3 ký tự!' },
          { max: 50, message: 'Tên dịch vụ tối đa 50 ký tự!' }
        ]}
      > 
        <Input />
      </Form.Item>
      <Form.Item 
        label="Giá" 
        name="gia" 
        rules={[ 
          { required: true, message: 'Nhập giá!' },
          { type: 'number', min: 1000, message: 'Giá phải lớn hơn 1.000đ!' }
        ]}
      > 
        <InputNumber min={1000} style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item 
        label="Thời gian (phút)" 
        name="thoiGian" 
        rules={[ 
          { required: true, message: 'Nhập thời gian!' },
          { type: 'number', min: 1, max: 180, message: 'Thời gian 1-180 phút!' }
        ]}
      > 
        <InputNumber min={1} max={180} style={{ width: '100%' }} />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={loading}>
        {initialData ? 'Cập nhật' : 'Thêm mới'}
      </Button>
    </Form>
  );
};

export default FormDichVu;
