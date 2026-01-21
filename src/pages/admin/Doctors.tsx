import React from "react";
import {
  Button,
  Form,
  Input,
  Modal,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  Popconfirm,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { PlusOutlined } from "@ant-design/icons";
import type { Doctor, DoctorStatus } from "../../types/doctor";
import {
  DOCTOR_STATUS_LABEL,
  DOCTOR_STATUS_COLOR,
  DOCTOR_STATUS_OPTIONS,
} from "../../types/doctor";
import { doctorService } from "../../services/doctor.service";

type DoctorFormValues = Omit<Doctor, "id">;

export default function Doctors() {
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<Doctor[]>([]);
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Doctor | null>(null);
  const [form] = Form.useForm<DoctorFormValues>();

  const load = async () => {
    setLoading(true);
    try {
      const list = await doctorService.list();
      setData(list);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({ status: "ACTIVE" });
    setOpen(true);
  };

  const openEdit = (d: Doctor) => {
    setEditing(d);
    form.resetFields();
    form.setFieldsValue({
      fullName: d.fullName,
      department: d.department,
      phone: d.phone,
      email: d.email,
      status: d.status,
    });
    setOpen(true);
  };

  const onSubmit = async () => {
    try {
      const values = await form.validateFields();

      setLoading(true);
      try {
        if (editing) {
          const updated = await doctorService.update(editing.id, values);
          setData((prev) => prev.map((x) => (x.id === editing.id ? updated : x)));
          message.success("Updated doctor");
        } else {
          const created = await doctorService.create(values);
          setData((prev) => [created, ...prev]);
          message.success("Created doctor");
        }
      } finally {
        setLoading(false);
      }

      setOpen(false);
      setEditing(null);
      form.resetFields();
    } catch {
      // validation error
    }
  };

  const onDelete = async (id: string) => {
    setLoading(true);
    try {
      await doctorService.remove(id);
      setData((prev) => prev.filter((x) => x.id !== id));
      message.success("Deleted doctor");
    } finally {
      setLoading(false);
    }
  };

  const columns: ColumnsType<Doctor> = [
    { title: "ID", dataIndex: "id", key: "id", width: 90 },
    { title: "Full Name", dataIndex: "fullName", key: "fullName" },
    { title: "Department", dataIndex: "department", key: "department" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (s: DoctorStatus) => (
        <Tag color={DOCTOR_STATUS_COLOR[s]}>
          {DOCTOR_STATUS_LABEL[s]}
        </Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 180,
      render: (_, record) => (
        <Space>
          <Button onClick={() => openEdit(record)}>Edit</Button>
          <Popconfirm
            title="Delete this doctor?"
            okText="Delete"
            okButtonProps={{ danger: true }}
            onConfirm={() => onDelete(record.id)}
          >
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];
  return (
    <div>
      <Space style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Doctors
        </Typography.Title>

        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          Add Doctor
        </Button>
      </Space>

      <Table
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={data}
        pagination={{ pageSize: 5 }}
      />

      <Modal
        title={editing ? "Edit Doctor" : "Create Doctor"}
        open={open}
        onCancel={() => {setOpen(false); setEditing(null); form.resetFields();}}
        onOk={onSubmit}
        confirmLoading={loading}
        okText={editing ? "Save" : "Create"}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="fullName" label="Full Name" rules={[{ required: true }]}>
            <Input placeholder="Doctor name" />
          </Form.Item>

          <Form.Item name="department" label="Department" rules={[{ required: true }]}>
            <Input placeholder="Cardiology / Neurology..." />
          </Form.Item>

          <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
            <Input placeholder="090x xxx xxx" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true }, { type: "email" }]}
          >
            <Input placeholder="doctor@hospital.com" />
          </Form.Item>

          <Form.Item name="status" label="Status" rules={[{ required: true }]}>
            <Select options={DOCTOR_STATUS_OPTIONS} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
