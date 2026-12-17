
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:3002/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showPopup, setShowPopup] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    email: "",
    phone: "",
    department: "IT",
    designation: "",
    salary: "",
    status: "Active",
  });

  // FETCH EMPLOYEES
  const fetchEmployees = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await response.json();
      setEmployees(Array.isArray(data) ? data : data.employees || []);
    } catch (error) {
      console.error(error);
      setError("Unable to connect to backend. Please check server.");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // HANDLE FORM INPUT
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // OPEN ADD POPUP
  const openAddPopup = () => {
    setEditId(null);

    setFormData({
      employeeId: "",
      name: "",
      email: "",
      phone: "",
      department: "IT",
      designation: "",
      salary: "",
      status: "Active",
    });

    setError("");
    setShowPopup(true);
  };

  // OPEN EDIT POPUP
  const openEditPopup = (employee) => {
    setEditId(employee._id);

    setFormData({
      employeeId: employee.employeeId || "",
      name: employee.name || "",
      email: employee.email || "",
      phone: employee.phone || "",
      department: employee.department || "IT",
      designation: employee.designation || "",
      salary: employee.salary || "",
      status: employee.status || "Active",
    });

    setError("");
    setShowPopup(true);
  };

  // ADD OR UPDATE EMPLOYEE
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL;

      const method = editId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          salary: Number(formData.salary),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save employee");
      }

      setShowPopup(false);
      fetchEmployees();
    } catch (error) {
      setError(error.message);
    }
  };

  // DELETE EMPLOYEE
  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Delete failed");
      }

      fetchEmployees();
    } catch (error) {
      alert(error.message);
    }
  };

  // FILTER EMPLOYEES
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (employee.name || "").toLowerCase().includes(searchText) ||
      (employee.email || "").toLowerCase().includes(searchText) ||
      (employee.employeeId || "").toLowerCase().includes(searchText);

    const matchesDepartment =
      department === "All" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  // DEPARTMENTS
  const departments = [
    "IT",
    "HR",
    "Finance",
    "Marketing",
    "Sales",
  ];

  // DASHBOARD
  return (
    <div className="app">

      <header className="header">
        <h1>Employee Management System</h1>
        <p>Manage your organization's employees efficiently</p>
      </header>

      <div className="dashboard">

        {/* STATISTICS */}
        <div className="stats">

          <div className="card">
            <h3>Total Employees</h3>
            <h2>{employees.length}</h2>
          </div>

          <div className="card">
            <h3>Departments</h3>
            <h2>{departments.length}</h2>
          </div>

          <div className="card">
            <h3>Active Employees</h3>
            <h2>
              {employees.filter(
                (employee) => employee.status === "Active"
              ).length}
            </h2>
          </div>

        </div>

        {/* SEARCH AND FILTER */}
        <div className="toolbar">

          <input
            type="text"
            placeholder="Search employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="All">All Departments</option>

            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <button className="add-btn" onClick={openAddPopup}>
            + Add Employee
          </button>

        </div>

        {error && !showPopup && (
          <p className="error">{error}</p>
        )}

        {/* EMPLOYEE TABLE */}
        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredEmployees.map((employee) => (
                <tr key={employee._id}>

                  <td>{employee.employeeId}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>{employee.phone}</td>
                  <td>{employee.department}</td>
                  <td>{employee.designation}</td>
                  <td>₹{employee.salary}</td>

                  <td>
                    <span
                      className={
                        employee.status === "Active"
                          ? "active"
                          : "inactive"
                      }
                    >
                      {employee.status}
                    </span>
                  </td>

                  <td className="actions">

                    <button
                      className="edit-btn"
                      onClick={() => openEditPopup(employee)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteEmployee(employee._id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="9" className="no-data">
                    No employees found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* ADD / EDIT POPUP */}
      {showPopup && (

        <div
          className="modal-overlay"
          onClick={() => setShowPopup(false)}
        >

          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>
              {editId ? "Edit Employee" : "Add Employee"}
            </h2>

            {error && (
              <p className="error">{error}</p>
            )}

            <form onSubmit={handleSubmit}>

              <label>Employee ID</label>
              <input
                type="text"
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />

              <label>Employee Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <label>Department</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>

              <label>Designation</label>
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleChange}
                required
              />

              <label>Salary</label>
              <input
                type="number"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                min="0"
                required
              />

              <label>Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <div className="modal-buttons">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowPopup(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="save-btn">
                  {editId ? "Update Employee" : "Save Employee"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
