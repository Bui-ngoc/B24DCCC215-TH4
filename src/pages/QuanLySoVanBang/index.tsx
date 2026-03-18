import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message, Space, Tag, Card, Tooltip } from 'antd';
import { PlusOutlined, LockOutlined, UnlockOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import {
    getDanhSachSoVanBang,
    themSoVanBang,
    suaSoVanBang,
    xoaSoVanBang,
    updateTrangThaiSo 
} from '../../services/sovanbang/sovanbangService';
import type { SoVanBang } from '../../models/sovanbang/sovanbang';

const QuanLySoVanBangPage: React.FC = () => {
    const [data, setData] = useState<SoVanBang[]>([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editing, setEditing] = useState<SoVanBang | null>(null);
    const [form] = Form.useForm();

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await getDanhSachSoVanBang();
            setData(res);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const openModal = (record?: SoVanBang) => {
        setEditing(record || null);
        if (record) {
            form.setFieldsValue(record);
        } else {
            form.resetFields();
        }
        setModalVisible(true);
    };

    const handleOk = async () => {
        try {
            const values = await form.validateFields();
            setLoading(true);
            if (editing) {
                await suaSoVanBang(editing.id, values);
                message.success('Cập nhật sổ thành công');
            } else {
                await themSoVanBang(values);
                message.success('Tạo sổ mới thành công');
            }
            setModalVisible(false);
            fetchData();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChangeStatus = (id: number, currentStatus: string) => {
        const newStatus = currentStatus === 'dangMo' ? 'daDong' : 'dangMo';
        const actionText = newStatus === 'dangMo' ? 'Mở lại sổ' : 'Đóng sổ';
        
        Modal.confirm({
            title: `Xác nhận ${actionText}?`,
            content: `Bạn có chắc chắn muốn ${actionText.toLowerCase()} này không?`,
            onOk: async () => {
                await updateTrangThaiSo(id, newStatus as 'dangMo' | 'daDong');
                message.success(`${actionText} thành công`);
                fetchData();
            }
        });
    };

    const columns = [
        { 
            title: 'Tên sổ văn bằng', 
            dataIndex: 'tenSo', 
            key: 'tenSo',
            render: (text: string) => <strong>{text}</strong>
        },
        { title: 'Năm', dataIndex: 'nam', key: 'nam', width: 100 },
        { 
            title: 'Trạng thái', 
            dataIndex: 'trangThai', 
            key: 'trangThai',
            render: (status: string) => (
                <Tag color={status === 'dangMo' ? 'green' : 'red'}>
                    {status === 'dangMo' ? 'ĐANG MỞ' : 'ĐÃ ĐÓNG'}
                </Tag>
            )
        },
        {
            title: 'Thao tác',
            key: 'action',
            render: (_: any, record: SoVanBang) => (
                <Space size="middle">
                    <Tooltip title="Chỉnh sửa">
                        <Button type="text" icon={<EditOutlined />} onClick={() => openModal(record)} />
                    </Tooltip>
                    
                    <Tooltip title={record.trangThai === 'dangMo' ? "Đóng sổ" : "Mở sổ"}>
                        <Button 
                            type="text" 
                            danger={record.trangThai === 'dangMo'}
                            icon={record.trangThai === 'dangMo' ? <LockOutlined /> : <UnlockOutlined />} 
                            onClick={() => handleChangeStatus(record.id, record.trangThai)}
                        />
                    </Tooltip>

                    <Tooltip title="Xóa">
                        <Button 
                            type="text" 
                            danger 
                            icon={<DeleteOutlined />} 
                            onClick={() => {
                                Modal.confirm({
                                    title: 'Xóa sổ?',
                                    onOk: async () => { await xoaSoVanBang(record.id); fetchData(); }
                                });
                            }} 
                        />
                    </Tooltip>
                </Space>
            ),
        },
    ];

    return (
        <div style={{ padding: '24px' }}>
            <Card 
                title={<span style={{fontSize: '20px'}}>📚 Quản lý Sổ Văn Bằng</span>}
                extra={
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
                        Thêm sổ mới
                    </Button>
                }
            >
                <Table 
                    columns={columns} 
                    dataSource={data} 
                    rowKey="id" 
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            <Modal
                title={editing ? "Cập nhật thông tin sổ" : "Tạo sổ văn bằng mới"}
                visible={modalVisible}
                onOk={handleOk}
                onCancel={() => setModalVisible(false)}
                confirmLoading={loading}
                destroyOnClose
            >
                <Form form={form} layout="vertical">
                    <Form.Item 
                        name="tenSo" 
                        label="Tên sổ" 
                        rules={[{ required: true, message: 'Vui lòng nhập tên sổ!' }]}
                    >
                        <Input placeholder="Ví dụ: Sổ cấp bằng tốt nghiệp năm 2026" />
                    </Form.Item>
                    <Form.Item 
                        name="nam" 
                        label="Năm quản lý" 
                        rules={[{ required: true, message: 'Vui lòng nhập năm!' }]}
                    >
                        <InputNumber style={{ width: '100%' }} placeholder="2026" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default QuanLySoVanBangPage;