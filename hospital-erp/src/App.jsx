import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import Modal from "./components/Modal";

import patientsData from "./data/patients.json";
import doctorsData from "./data/doctors.json";
import appointmentsData from "./data/appointments.json";
import billingData from "./data/billing.json";

import {
  Users, Stethoscope, CalendarDays, IndianRupee,
  Plus, Search, Trash2, Pencil, Check, X
} from "lucide-react";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";

import "./App.css";

const loadData = (key, initial) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  } catch {
    return initial;
  }
};

function App() {
  const [patients, setPatients] = useState(() =>
    loadData("patients", patientsData)
  );

  const [doctors, setDoctors] = useState(() =>
    loadData("doctors", doctorsData)
  );

  const [appointments, setAppointments] = useState(() =>
    loadData("appointments", appointmentsData)
  );

  const [billing, setBilling] = useState(() =>
    loadData("billing", billingData)
  );

  const location = useLocation();

  function updateData(key, setter, data) {
    setter(data);
    localStorage.setItem(key, JSON.stringify(data));
  }

  const pageNames = {
    "/": "Dashboard",
    "/patients": "Patients",
    "/doctors": "Doctors",
    "/appointments": "Appointments",
    "/billing": "Billing",
    "/reports": "Reports"
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-content">
          <div className="page-heading">
            <div>
              <h1>{pageNames[location.pathname] || "Dashboard"}</h1>
              <p>Welcome back! Here's your hospital overview.</p>
            </div>
          </div>

          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  patients={patients}
                  doctors={doctors}
                  appointments={appointments}
                  billing={billing}
                />
              }
            />

            <Route
              path="/patients"
              element={
                <Patients
                  data={patients}
                  update={(d) => updateData("patients", setPatients, d)}
                />
              }
            />

            <Route
              path="/doctors"
              element={
                <Doctors
                  data={doctors}
                  update={(d) => updateData("doctors", setDoctors, d)}
                />
              }
            />

            <Route
              path="/appointments"
              element={
                <Appointments
                  data={appointments}
                  patients={patients}
                  doctors={doctors}
                  update={(d) => updateData("appointments", setAppointments, d)}
                />
              }
            />

            <Route
              path="/billing"
              element={
                <Billing
                  data={billing}
                  patients={patients}
                  update={(d) => updateData("billing", setBilling, d)}
                />
              }
            />

            <Route
              path="/reports"
              element={
                <Reports
                  patients={patients}
                  appointments={appointments}
                  billing={billing}
                />
              }
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}

/* DASHBOARD */

function Dashboard({ patients, doctors, appointments, billing }) {
  const today = new Date().toISOString().slice(0, 10);

  const todayAppointments = appointments.filter(
    a => a.date === today
  ).length;

  const revenue = billing
    .filter(b => b.status === "Paid")
    .reduce((sum, b) => sum + Number(b.amount), 0);

  return (
    <>
      <div className="stats-grid">
        <StatCard
          title="Total Patients"
          value={patients.length}
          subtitle="Registered patients"
          icon={Users}
        />

        <StatCard
          title="Total Doctors"
          value={doctors.length}
          subtitle="Hospital doctors"
          icon={Stethoscope}
        />

        <StatCard
          title="Appointments Today"
          value={todayAppointments}
          subtitle="Scheduled appointments"
          icon={CalendarDays}
        />

        <StatCard
          title="Total Revenue"
          value={`₹${revenue.toLocaleString("en-IN")}`}
          subtitle="Paid invoices"
          icon={IndianRupee}
        />
      </div>

      <div className="content-card">
        <div className="section-heading">
          <h3>Recent Appointments</h3>
          <span className="muted">Latest records</span>
        </div>

        <Table
          columns={["Patient", "Doctor", "Department", "Date", "Status"]}
          rows={appointments.slice(0, 5).map(a => [
            a.patient,
            a.doctor,
            a.department,
            a.date,
            <Status value={a.status} />
          ])}
        />
      </div>

      <div className="content-card">
        <div className="section-heading">
          <h3>Recent Invoices</h3>
          <span className="muted">Latest billing records</span>
        </div>

        <Table
          columns={["Invoice ID", "Patient", "Description", "Amount", "Status"]}
          rows={billing.slice(0, 5).map(b => [
            b.id,
            b.patient,
            b.description,
            `₹${Number(b.amount).toLocaleString("en-IN")}`,
            <Status value={b.status} />
          ])}
        />
      </div>
    </>
  );
}

/* TABLE */

function Table({ columns, rows }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {columns.map((c, i) => <th key={i}>{c}</th>)}
          </tr>
        </thead>

        <tbody>
          {rows.length ? rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          )) : (
            <tr>
              <td colSpan={columns.length} className="empty">
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/* STATUS */

function Status({ value }) {
  const type = value.toLowerCase().replace(" ", "-");

  return (
    <span className={`status ${type}`}>
      {value}
    </span>
  );
}

/* GENERIC RECORD TABLE */

function RecordPage({
  title,
  data,
  columns,
  searchFields,
  onAdd,
  onDelete,
  onEdit,
  addLabel = "Add Record"
}) {
  const [search, setSearch] = useState("");

  const filtered = data.filter(item =>
    searchFields.some(field =>
      String(item[field] || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  );

  return (
    <div className="content-card">
      <div className="toolbar">
        <div className="search-box table-search">
          <Search size={17} />
          <input
            placeholder={`Search ${title.toLowerCase()}...`}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {onAdd && (
          <button className="primary-btn" onClick={onAdd}>
            <Plus size={17} /> {addLabel}
          </button>
        )}
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              {columns.map(c => <th key={c.label}>{c.label}</th>)}
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map(item => (
              <tr key={item.id}>
                {columns.map(c => (
                  <td key={c.key}>
                    {c.status
                      ? <Status value={item[c.key]} />
                      : c.render
                        ? c.render(item)
                        : item[c.key]}
                  </td>
                ))}

                <td>
                  <div className="actions">
                    {onEdit && (
                      <button
                        className="action-btn edit"
                        title="Edit"
                        onClick={() => onEdit(item)}
                      >
                        <Pencil size={16} />
                      </button>
                    )}

                    <button
                      className="action-btn delete"
                      title="Delete"
                      onClick={() => onDelete(item.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="empty">
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        Showing {filtered.length} of {data.length} records
      </div>
    </div>
  );
}

/* FORM MODAL */

function RecordModal({ title, fields, initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || {});

  function submit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={submit} className="record-form">
        {fields.map(field => (
          <label key={field.name}>
            {field.label}

            {field.options ? (
              <select
                required
                value={form[field.name] || ""}
                onChange={e =>
                  setForm({ ...form, [field.name]: e.target.value })
                }
              >
                <option value="">Select {field.label}</option>
                {field.options.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            ) : (
              <input
                required={field.required !== false}
                type={field.type || "text"}
                min={field.type === "number" ? "0" : undefined}
                value={form[field.name] ?? ""}
                onChange={e =>
                  setForm({ ...form, [field.name]: e.target.value })
                }
              />
            )}
          </label>
        ))}

        <div className="form-actions">
          <button type="button" className="secondary-btn" onClick={onClose}>
            Cancel
          </button>

          <button type="submit" className="primary-btn">
            Save Record
          </button>
        </div>
      </form>
    </Modal>
  );
}

/* PATIENTS */

function Patients({ data, update }) {
  const [modal, setModal] = useState(null);

  const fields = [
    { name: "name", label: "Patient Name" },
    { name: "age", label: "Age", type: "number" },
    { name: "gender", label: "Gender", options: ["Male", "Female", "Other"] },
    { name: "phone", label: "Phone Number" },
    { name: "bloodGroup", label: "Blood Group", options: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"] },
    { name: "status", label: "Status", options: ["Active", "Inactive"] }
  ];

  function save(form) {
    if (modal.edit) {
      update(data.map(p => p.id === modal.edit.id ? { ...form, id: modal.edit.id } : p));
    } else {
      update([...data, { ...form, id: `PAT${Date.now()}` }]);
    }
    setModal(null);
  }

  return (
    <>
      <RecordPage
        title="Patients"
        data={data}
        columns={[
          { key: "id", label: "Patient ID" },
          { key: "name", label: "Patient Name" },
          { key: "age", label: "Age" },
          { key: "gender", label: "Gender" },
          { key: "phone", label: "Phone" },
          { key: "bloodGroup", label: "Blood Group" },
          { key: "status", label: "Status", status: true }
        ]}
        searchFields={["id", "name", "phone"]}
        onAdd={() => setModal({})}
        onEdit={item => setModal({ edit: item })}
        onDelete={id => update(data.filter(p => p.id !== id))}
      />

      {modal && (
        <RecordModal
          title={modal.edit ? "Edit Patient" : "Add Patient"}
          fields={fields}
          initial={modal.edit}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

/* DOCTORS */

function Doctors({ data, update }) {
  const [modal, setModal] = useState(null);

  const fields = [
    { name: "name", label: "Doctor Name" },
    { name: "department", label: "Department" },
    { name: "specialization", label: "Specialization" },
    { name: "phone", label: "Phone" },
    { name: "experience", label: "Experience (years)", type: "number" },
    { name: "status", label: "Status", options: ["Available", "On Leave"] }
  ];

  function save(form) {
    if (modal.edit) {
      update(data.map(d => d.id === modal.edit.id ? { ...form, id: modal.edit.id } : d));
    } else {
      update([...data, { ...form, id: `DOC${Date.now()}` }]);
    }
    setModal(null);
  }

  return (
    <>
      <RecordPage
        title="Doctors"
        data={data}
        columns={[
          { key: "id", label: "Doctor ID" },
          { key: "name", label: "Doctor Name" },
          { key: "department", label: "Department" },
          { key: "specialization", label: "Specialization" },
          { key: "experience", label: "Experience (Years)" },
          { key: "phone", label: "Phone" },
          { key: "status", label: "Status", status: true }
        ]}
        searchFields={["id", "name", "department"]}
        onAdd={() => setModal({})}
        onEdit={item => setModal({ edit: item })}
        onDelete={id => update(data.filter(d => d.id !== id))}
      />

      {modal && (
        <RecordModal
          title={modal.edit ? "Edit Doctor" : "Add Doctor"}
          fields={fields}
          initial={modal.edit}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

/* APPOINTMENTS */

function Appointments({ data, patients, doctors, update }) {
  const [modal, setModal] = useState(null);

  const fields = [
    { name: "patient", label: "Patient", options: patients.map(p => p.name) },
    { name: "doctor", label: "Doctor", options: doctors.map(d => d.name) },
    { name: "department", label: "Department" },
    { name: "date", label: "Date", type: "date" },
    { name: "time", label: "Time", type: "time" },
    { name: "status", label: "Status", options: ["Pending", "Confirmed", "Completed", "Cancelled"] }
  ];

  function save(form) {
    if (modal.edit) {
      update(data.map(a => a.id === modal.edit.id ? { ...form, id: modal.edit.id } : a));
    } else {
      update([...data, { ...form, id: `APT${Date.now()}` }]);
    }
    setModal(null);
  }

  return (
    <>
      <RecordPage
        title="Appointments"
        data={data}
        columns={[
          { key: "id", label: "Appointment ID" },
          { key: "patient", label: "Patient" },
          { key: "doctor", label: "Doctor" },
          { key: "department", label: "Department" },
          { key: "date", label: "Date" },
          { key: "time", label: "Time" },
          { key: "status", label: "Status", status: true }
        ]}
        searchFields={["id", "patient", "doctor"]}
        onAdd={() => setModal({})}
        onEdit={item => setModal({ edit: item })}
        onDelete={id => update(data.filter(a => a.id !== id))}
      />

      {modal && (
        <RecordModal
          title={modal.edit ? "Edit Appointment" : "Book Appointment"}
          fields={fields}
          initial={modal.edit}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

/* BILLING */

function Billing({ data, patients, update }) {
  const [modal, setModal] = useState(null);

  const fields = [
    { name: "patient", label: "Patient", options: patients.map(p => p.name) },
    { name: "description", label: "Description" },
    { name: "amount", label: "Amount (₹)", type: "number" },
    { name: "date", label: "Invoice Date", type: "date" },
    { name: "status", label: "Payment Status", options: ["Paid", "Pending"] }
  ];

  function save(form) {
    if (modal.edit) {
      update(data.map(b => b.id === modal.edit.id ? { ...form, id: modal.edit.id } : b));
    } else {
      update([...data, { ...form, id: `INV${Date.now()}` }]);
    }
    setModal(null);
  }

  const total = data.reduce((sum, b) => sum + Number(b.amount), 0);

  return (
    <>
      <div className="stats-grid billing-stats">
        <StatCard title="Total Invoices" value={data.length} subtitle="All invoices" />
        <StatCard title="Total Amount" value={`₹${total.toLocaleString("en-IN")}`} subtitle="Total billed" />
        <StatCard
          title="Paid Amount"
          value={`₹${data.filter(b => b.status === "Paid").reduce((s, b) => s + Number(b.amount), 0).toLocaleString("en-IN")}`}
          subtitle="Successfully paid"
        />
      </div>

      <RecordPage
        title="Billing"
        data={data}
        columns={[
          { key: "id", label: "Invoice ID" },
          { key: "patient", label: "Patient" },
          { key: "description", label: "Description" },
          { key: "amount", label: "Amount", render: b => `₹${Number(b.amount).toLocaleString("en-IN")}` },
          { key: "date", label: "Date" },
          { key: "status", label: "Status", status: true }
        ]}
        searchFields={["id", "patient"]}
        onAdd={() => setModal({})}
        onEdit={item => setModal({ edit: item })}
        onDelete={id => update(data.filter(b => b.id !== id))}
        addLabel="Create Invoice"
      />

      {modal && (
        <RecordModal
          title={modal.edit ? "Edit Invoice" : "Create Invoice"}
          fields={fields}
          initial={modal.edit}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}

/* REPORTS */

function Reports({ patients, appointments, billing }) {
  const paid = billing.filter(b => b.status === "Paid")
    .reduce((sum, b) => sum + Number(b.amount), 0);

  const pending = billing.filter(b => b.status === "Pending")
    .reduce((sum, b) => sum + Number(b.amount), 0);

  const chartData = [
    { name: "Patients", total: patients.length },
    { name: "Appointments", total: appointments.length },
    { name: "Invoices", total: billing.length }
  ];

  return (
    <>
      <div className="stats-grid">
        <StatCard title="Total Patients" value={patients.length} subtitle="Registered patients" />
        <StatCard title="Appointments" value={appointments.length} subtitle="All appointments" />
        <StatCard title="Paid Revenue" value={`₹${paid.toLocaleString("en-IN")}`} subtitle="Paid invoices" />
        <StatCard title="Pending Payments" value={`₹${pending.toLocaleString("en-IN")}`} subtitle="Outstanding invoices" />
      </div>

      <div className="content-card">
        <div className="section-heading">
          <h3>Hospital Overview</h3>
          <span className="muted">Current dataset</span>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="total" fill="#3976D9" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="content-card">
        <div className="section-heading">
          <h3>Payment Summary</h3>
        </div>

        <Table
          columns={["Payment Category", "Amount"]}
          rows={[
            ["Paid Payments", `₹${paid.toLocaleString("en-IN")}`],
            ["Pending Payments", `₹${pending.toLocaleString("en-IN")}`],
            ["Total Billed", `₹${(paid + pending).toLocaleString("en-IN")}`]
          ]}
        />
      </div>
    </>
  );
}

export default App;