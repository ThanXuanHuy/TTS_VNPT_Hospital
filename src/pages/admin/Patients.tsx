import React from "react";
import { Card, Drawer, Input, Space, Table, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";

import type { Patient } from "../../types/patient";
import { GENDER_LABEL } from "../../types/patient";
import { patientService } from "../../services/patient.service";
import { fakePatients } from "../../services/fakePatients";
import dayjs from "dayjs";

export default function Patients() {
  const [loading, setLoading] = React.useState(false);
  const [data, setData] = React.useState<Patient[]>([]);
  const [keyword, setKeyword] = React.useState("");
  const [selected, setSelected] = React.useState<Patient | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const load = async () => {
    setLoading(true);
    try {
      await patientService.seedIfEmpty(fakePatients);
      const list = await patientService.list();
      setData(list);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    load();
  }, []);

  const filtered = React.useMemo(() => {
    const k = keyword.trim().toLowerCase();
    if (!k) return data;
    return data.filter((p) => {
      const hay = `${p.fullName} ${p.phone} ${p.id}`.toLowerCase();
      return hay.includes(k);
    });
  }, [data, keyword]);

  const columns: ColumnsType<Patient> = [
    { title: "Mã BN", dataIndex: "id", key: "id", width: 110 },
    { title: "Họ tên", dataIndex: "fullName", key: "fullName" },
    { title: "SĐT", dataIndex: "phone", key: "phone", width: 140 },
    { title: "Ngày sinh", dataIndex: "dob", key: "dob", width: 120 },
    {
      title: "Giới tính",
      dataIndex: "gender",
      key: "gender",
      width: 110,
      render: (g: Patient["gender"]) => <Tag>{GENDER_LABEL[g]}</Tag>,
    },
    {
        title: "Tuổi",
        key: "age",
        width: 80,
        render: (_, r) => dayjs().diff(dayjs(r.dob), "year"),
    },
  ];

  return (
    <div>
      <Space style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <Typography.Title level={4} style={{ margin: 0 }}>
          Patients
        </Typography.Title>

        <Input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Search name "
          style={{ width: 320 }}
        />
      </Space>

      <Card>
        <Table
          rowKey="id"
          loading={loading}
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 8 }}
          onRow={(record) => ({
            onClick: () => {
              setSelected(record);
              setDrawerOpen(true);
            },
          })}
        />
      </Card>

      <Drawer
        title="Patient details"
        open={drawerOpen}
        onClose={() => {
            setDrawerOpen(false);
            setSelected(null);
        }}
        width={420}
      >
        {selected ? (
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <div><b>Mã BN:</b> {selected.id}</div>
            <div><b>Họ tên:</b> {selected.fullName}</div>
            <div><b>SĐT:</b> {selected.phone}</div>
            <div><b>Ngày sinh:</b> {selected.dob}</div>
            <div><b>Giới tính:</b> {GENDER_LABEL[selected.gender]}</div>
            <div><b>Địa chỉ:</b> {selected.address || "-"}</div>
          </Space>
        ) : null}
      </Drawer>
    </div>
  );
}
