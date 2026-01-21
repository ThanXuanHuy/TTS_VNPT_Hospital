import React from "react";
import { Card, Col, Row, Statistic, Table, Tag, Typography } from "antd";
import dayjs from "dayjs";

import { doctorService } from "../../services/doctor.service";
import { appointmentService } from "../../services/appointment.service";

import { fakeDoctors } from "../../services/fakeDoctors";
import { fakeAppointments } from "../../services/fakeAppointments";

import type { Appointment, AppointmentStatus } from "../../types/appointment";
import { APPOINTMENT_STATUS_COLOR, APPOINTMENT_STATUS_LABEL } from "../../types/appointment";

const statusTag = (s: AppointmentStatus) => (
  <Tag color={APPOINTMENT_STATUS_COLOR[s]}>{APPOINTMENT_STATUS_LABEL[s]}</Tag>
);

export default function Dashboard() {
  const [loading, setLoading] = React.useState(false);

  const [totalDoctors, setTotalDoctors] = React.useState(0);
  const [todayAppointments, setTodayAppointments] = React.useState<Appointment[]>([]);

  const todayStr = dayjs().format("YYYY-MM-DD");

  const load = async () => {
    setLoading(true);
    try {
      // ✅ seed 1 lần (nếu bạn muốn demo có sẵn data)
      await doctorService.seedIfEmpty(fakeDoctors);
      await appointmentService.seedIfEmpty(fakeAppointments);

      const doctors = await doctorService.list();
      const appts = await appointmentService.list();

      setTotalDoctors(doctors.length);

      const todayList = appts.filter((a) => a.date === todayStr);
      setTodayAppointments(todayList);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    load();
  }, []);

  const countByStatus = (s: AppointmentStatus) =>
    todayAppointments.filter((a) => a.status === s).length;

  const pendingTop5 = todayAppointments
    .filter((a) => a.status === "PENDING")
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 5);

  const columns = [
    { title: "Time", dataIndex: "time", key: "time", width: 90 },
    { title: "Patient", dataIndex: "patientName", key: "patientName" },
    { title: "Doctor", dataIndex: "doctorName", key: "doctorName" },
    { title: "Department", dataIndex: "department", key: "department" },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 140,
      render: (s: AppointmentStatus) => statusTag(s),
    },
  ];

  return (
    <div>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        Dashboard ({todayStr})
      </Typography.Title>

      <Row gutter={[12, 12]}>
        <Col xs={24} sm={12} lg={6}>
          <Card loading={loading}>
            <Statistic title="Total Doctors" value={totalDoctors} />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card loading={loading}>
            <Statistic title="Appointments Today" value={todayAppointments.length} />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card loading={loading}>
            <Statistic title="Pending Today" value={countByStatus("PENDING")} />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card loading={loading}>
            <Statistic title="Completed Today" value={countByStatus("COMPLETED")} />
          </Card>
        </Col>
      </Row>

      <Card style={{ marginTop: 12 }} title="Pending appointments today" loading={loading}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={pendingTop5}
          pagination={false}
          size="small"
        />
      </Card>
    </div>
  );
}
