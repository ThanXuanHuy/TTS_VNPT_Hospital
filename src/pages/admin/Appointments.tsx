import React from "react";
import {
  Button,
  DatePicker,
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
import dayjs from "dayjs";

import type { Appointment, AppointmentStatus } from "../../types/appointment";
import {
  APPOINTMENT_STATUS_LABEL,
  APPOINTMENT_STATUS_COLOR,
  APPOINTMENT_STATUS_OPTIONS,
} from "../../types/appointment";

import { fakeDoctors } from "../../services/fakeDoctors";
import { fakeAppointments } from "../../services/fakeAppointments";
import { appointmentService } from "../../services/appointment.service";

type AppointmentFormValues = {
  date: any; // dayjs
  time: string;
  patientName: string;
  doctorId: string;
  status: AppointmentStatus;
};

const statusTag = (s: AppointmentStatus) => (
  <Tag color={APPOINTMENT_STATUS_COLOR[s]}>{APPOINTMENT_STATUS_LABEL[s]}</Tag>
);

export default function Appointments() {
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<Appointment[]>([]);

  // filters (worklist)
  const [filterDate, setFilterDate] = React.useState(dayjs()); // default today
  const [filterStatus, setFilterStatus] = React.useState<AppointmentStatus | "ALL">("ALL");
  const [filterDoctor, setFilterDoctor] = React.useState<string | "ALL">("ALL");
  const [filterDept, setFilterDept] = React.useState<string | "ALL">("ALL");
  const [keyword, setKeyword] = React.useState("");

  // modal create/edit (giữ lại)
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Appointment | null>(null);
  const [form] = Form.useForm<AppointmentFormValues>();

  const load = async () => {
    setLoading(true);
    try {
      await appointmentService.seedIfEmpty(fakeAppointments);
      const list = await appointmentService.list();
      setData(list);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    load();
  }, []);

  // departments options from doctors
  const departmentOptions = React.useMemo(() => {
    const set = new Set(fakeDoctors.map((d) => d.department));
    return Array.from(set).map((dep) => ({ value: dep, label: dep }));
  }, []);

  const filtered = React.useMemo(() => {
    const k = keyword.trim().toLowerCase();
    const dateStr = filterDate.format("YYYY-MM-DD");

    return data.filter((a) => {
      // filter by date (worklist)
      if (a.date !== dateStr) return false;

      // status
      if (filterStatus !== "ALL" && a.status !== filterStatus) return false;

      // doctor
      if (filterDoctor !== "ALL" && a.doctorId !== filterDoctor) return false;

      // department
      if (filterDept !== "ALL" && a.department !== filterDept) return false;

      // keyword search
      if (k) {
        const hay = `${a.patientName} ${a.doctorName} ${a.department} ${a.id}`.toLowerCase();
        if (!hay.includes(k)) return false;
      }
      return true;
    });
  }, [data, filterDate, filterStatus, filterDoctor, filterDept, keyword]);

  // quick actions (admin)
  const setStatus = async (id: string, status: AppointmentStatus) => {
    setLoading(true);
    try {
      const updated = await appointmentService.setStatus(id, status);
      setData((prev) => prev.map((x) => (x.id === id ? updated : x)));
      message.success("Updated status");
    } finally {
      setLoading(false);
    }
  };

  const onDelete = async (id: string) => {
    setLoading(true);
    try {
      await appointmentService.remove(id);
      setData((prev) => prev.filter((x) => x.id !== id));
      message.success("Deleted appointment");
    } finally {
      setLoading(false);
    }
  };

  // modal create/edit
  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    form.setFieldsValue({ status: "CONFIRMED", date: filterDate });
    setOpen(true);
  };

  const openEdit = (a: Appointment) => {
    setEditing(a);
    form.resetFields();
    form.setFieldsValue({
      date: dayjs(a.date),
      time: a.time,
      patientName: a.patientName,
      doctorId: a.doctorId,
      status: a.status,
    });
    setOpen(true);
  };

  const onSubmit = async () => {
    try {
      const values = await form.validateFields();
      const doctor = fakeDoctors.find((d) => d.id === values.doctorId);

      if (!doctor) {
        message.error("Doctor not found");
        return;
      }

      const payload: Omit<Appointment, "id"> = {
        date: dayjs(values.date).format("YYYY-MM-DD"),
        time: values.time,
        patientName: values.patientName,
        doctorId: doctor.id,
        doctorName: doctor.fullName,
        department: doctor.department,
        status: values.status,
      };

      setLoading(true);
      try {
        if (editing) {
          const updated = await appointmentService.update(editing.id, payload);
          setData((prev) => prev.map((x) => (x.id === editing.id ? updated : x)));
          message.success("Updated appointment");
        } else {
          const created = await appointmentService.create(payload);
          setData((prev) => [created, ...prev]);
          message.success("Created appointment");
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

  const columns: ColumnsType<Appointment> = [
    { title: "Time", dataIndex: "time", key: "time", width: 90, sorter: (a, b) => a.time.localeCompare(b.time) },
    { title: "Patient", dataIndex: "patientName", key: "patientName" },
    { title: "Doctor", dataIndex: "doctorName", key: "doctorName" },
    { title: "Department", dataIndex: "department", key: "department" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 160,
      render: (s: AppointmentStatus) => statusTag(s),
    },
    {
      title: "Quick actions",
      key: "quick",
      width: 260,
      render: (_, record) => (
        <Space wrap>
          <Button
            size="small"
            disabled={record.status !== "PENDING"}
            onClick={() => setStatus(record.id, "CONFIRMED")}
          >
            Confirm
          </Button>

          <Button
            size="small"
            disabled={record.status !== "CONFIRMED"}
            onClick={() => setStatus(record.id, "COMPLETED")}
          >
            Complete
          </Button>

          <Button
            size="small"
            danger
            disabled={record.status === "CANCELLED" || record.status === "COMPLETED"}
            onClick={() => setStatus(record.id, "CANCELLED")}
          >
            Cancel
          </Button>
        </Space>
      ),
    },
    {
      title: "Manage",
      key: "actions",
      width: 180,
      render: (_, record) => (
        <Space>
          <Button size="small" onClick={() => openEdit(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Delete this appointment?"
            okText="Delete"
            okButtonProps={{ danger: true }}
            onConfirm={() => onDelete(record.id)}
          >
            <Button size="small" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Space style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Appointment Worklist
        </Typography.Title>

        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          Add (manual)
        </Button>
      </Space>

      {/* FILTER BAR (Admin EMR style) */}
      <Space wrap style={{ marginBottom: 12 }}>
        <DatePicker value={filterDate} onChange={(v) => v && setFilterDate(v)} />
        <Select
          value={filterDept}
          onChange={setFilterDept}
          style={{ width: 200 }}
          options={[{ value: "ALL", label: "All departments" }, ...departmentOptions]}
        />
        <Select
          value={filterDoctor}
          onChange={setFilterDoctor}
          style={{ width: 260 }}
          options={[
            { value: "ALL", label: "All doctors" },
            ...fakeDoctors.map((d) => ({
              value: d.id,
              label: `${d.fullName} - ${d.department}`,
            })),
          ]}
        />
        <Select
          value={filterStatus}
          onChange={(v) => setFilterStatus(v)}
          style={{ width: 200 }}
          options={[{ value: "ALL", label: "All status" }, ...APPOINTMENT_STATUS_OPTIONS]}
        />
        <Input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search"
          style={{ width: 260 }}
        />
      </Space>

      <Table
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={filtered}
        pagination={{ pageSize: 8 }}
      />

      {/* Modal create/edit */}
      <Modal
        title={editing ? "Edit Appointment" : "Create Appointment"}
        open={open}
        onCancel={() => {
          setOpen(false);
          setEditing(null);
          form.resetFields();
        }}
        onOk={onSubmit}
        okText={editing ? "Save" : "Create"}
        confirmLoading={loading}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="patientName" label="Patient Name" rules={[{ required: true }]}>
            <Input placeholder="Patient name" />
          </Form.Item>

          <Form.Item name="doctorId" label="Doctor" rules={[{ required: true }]}>
            <Select
              placeholder="Select doctor"
              options={fakeDoctors.map((d) => ({
                value: d.id,
                label: `${d.fullName} - ${d.department}`,
              }))}
            />
          </Form.Item>

          <Form.Item name="date" label="Date" rules={[{ required: true }]}>
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="time" label="Time" rules={[{ required: true }]}>
            <Input placeholder="09:30" />
          </Form.Item>

          <Form.Item name="status" label="Status" rules={[{ required: true }]}>
            <Select options={APPOINTMENT_STATUS_OPTIONS} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
