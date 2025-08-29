import React, { useState, useEffect } from "react";
import axios from "axios";
import { Users, Eye, Edit, Trash2, ChevronDown, ChevronUp } from "lucide-react";

const EmployeesTable = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get("http://localhost:3000/employees");

        // Map backend fields to frontend table
        const mappedEmployees = res.data.map((emp) => ({
          id: emp.id,
          name: emp.sr || "N/A",
          position: emp.employeeType || "N/A",
          department: emp.location || "N/A",
          email: emp.email || "N/A",
          phone: emp.phoneNumber || "N/A",
          salary: emp.netSalary || 0,
          joinDate: emp.hiringDate,
          status: emp.employeeType || "Fulltime",
          avatar: emp.sr
            ? emp.sr[0] + (emp.sr.split(" ")[1]?.[0] || "")
            : "NA",
        }));

        setEmployees(mappedEmployees);
      } catch (err) {
        console.error("Failed to fetch employees:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  if (loading) return <p>Loading employees...</p>;
  if (!employees.length) return <p>No employees found.</p>;

  // Decide how many employees to show
  const displayedEmployees = showAll ? employees : employees.slice(0, 5);

  return (
    <div style={styles.card}>
      {/* Header */}
      <h3 style={styles.cardTitle}>
        <Users size={20} />
        Employee List ({employees.length} employees)
      </h3>

      {/* Employee Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.tableHeader}>Employee</th>
            <th style={styles.tableHeader}>Position</th>
            <th style={styles.tableHeader}>Department</th>
            <th style={styles.tableHeader}>Salary</th>
            <th style={styles.tableHeader}>Join Date</th>
            <th style={styles.tableHeader}>Employee Type</th>
            <th style={styles.tableHeader}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {displayedEmployees.map((emp) => (
            <tr
              key={emp.id}
              style={styles.tableRow}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              {/* Employee with avatar */}
              <td style={styles.tableCell}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={styles.userAvatar}>{emp.avatar}</div>
                  <div>
                    <div style={{ fontWeight: "600" }}>{emp.name}</div>
                    <div style={{ fontSize: "12px", opacity: "0.7" }}>{emp.email}</div>
                  </div>
                </div>
              </td>

              <td style={styles.tableCell}>{emp.position}</td>
              <td style={styles.tableCell}>{emp.department}</td>
              <td style={styles.tableCell}>
                ${emp.salary.toLocaleString()}
              </td>
              <td style={styles.tableCell}>
                {emp.joinDate
                  ? new Date(emp.joinDate).toLocaleDateString("en-US")
                  : "N/A"}
              </td>
              <td style={styles.tableCell}>{getStatusBadge(emp.status)}</td>

              {/* Actions */}
              <td style={styles.tableCell}>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button style={styles.actionBtn} title="View Details">
                    <Eye size={14} />
                  </button>
                  <button style={styles.actionBtn} title="Edit Employee">
                    <Edit size={14} />
                  </button>
                  <button style={styles.actionBtn} title="Delete Employee">
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Expand / Collapse Button */}
      {employees.length > 5 && (
        <div style={{ textAlign: "center", marginTop: "12px" }}>
          <button
            style={styles.toggleBtn}
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? (
              <>
                Show Less <ChevronUp size={16} />
              </>
            ) : (
              <>
                Show All <ChevronDown size={16} />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

// 🔹 Helper: status badge
const getStatusBadge = (status) => {
  let bg = "#e5e7eb";
  let color = "#374151";
  if (status === "Active") {
    bg = "#d1fae5";
    color = "#065f46";
  } else if (status === "On Leave") {
    bg = "#fef3c7";
    color = "#92400e";
  } else if (status === "Inactive") {
    bg = "#fee2e2";
    color = "#991b1b";
  }

  return (
    <span
      style={{
        background: bg,
        color,
        padding: "4px 10px",
        borderRadius: "9999px",
        fontWeight: "600",
        fontSize: "12px",
      }}
    >
      {status}
    </span>
  );
};

// 🔹 Styles
const styles = {
  card: {
    padding: "20px",
    background: "rgba(255, 255, 255, 0.05)", // semi-transparent instead of white
    backdropFilter: "blur(8px)",             // glass effect
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
    marginTop: "20px",
    transition: "all 0.3s ease",
  },
  cardTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    color: "#f3f4f6",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "16px",
  },
  tableHeader: {
    textAlign: "left",
    padding: "12px",
    fontWeight: "600",
    fontSize: "14px",
    borderBottom: "2px solid rgba(255,255,255,0.1)",
    color: "#d1d5db",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  tableRow: {
    transition: "background 0.3s ease",
  },
  tableCell: {
    padding: "12px",
    fontSize: "14px",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    color: "#e5e7eb",
  },
  userAvatar: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    fontSize: "12px",
    background: "linear-gradient(135deg, #3b82f6, #1e40af)", // gradient avatar
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "600",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  },
  actionBtn: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "6px",
    borderRadius: "8px",
    cursor: "pointer",
    color: "#93c5fd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.25s ease",
  },
    toggleBtn: {
    background: "rgba(59,130,246,0.15)",
    border: "1px solid rgba(59,130,246,0.4)",
    borderRadius: "8px",
    padding: "6px 12px",
    cursor: "pointer",
    color: "#d1d5db",
    fontWeight: "500",
    fontSize: "14px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    transition: "all 0.2s ease",
  },
};

export default EmployeesTable;
