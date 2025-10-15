import React, { useState } from "react";

export default function SortableTable() {
  const data = [
    { name: "Alice", dept: "Engineering", salary: 90000 },
    { name: "Bob", dept: "Marketing", salary: 75000 },
    { name: "Charlie", dept: "Finance", salary: 82000 },
    { name: "Yathi", dept: "Marketing", salary: 300000 },
    { name: "Suman", dept: "Marketing", salary: 100000 },
  ];

  const [employees, setEmployees] = useState(data);
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [searchTerm, setSearchTerm] = useState("");

  const sortBy = (key) => {
    const dir = sort.key === key && sort.dir === "asc" ? "desc" : "asc";

    const sorted = [...employees].sort((a, b) => {
      if (a[key] > b[key]) {
        return dir === "asc" ? 1 : -1;
      }
      if (a[key] < b[key]) {
        return dir === "asc" ? -1 : 1;
      }
      return 0;
    });

    setEmployees(sorted);
    setSort({ key, dir });
  };

  const getSortIndicator = (key) => {
    if (sort.key !== key) return null;
    return sort.dir === "asc" ? " ▲" : " ▼";
  };

  // Filter employees by search term
  const filteredEmployees = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.dept.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Styles
  const tableStyle = {
    borderCollapse: "collapse",
    width: "80%",
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
  };

  const thStyle = {
    border: "1px solid #ddd",
    padding: "12px",
    backgroundColor: "#4CAF50",
    color: "white",
    cursor: "pointer",
    userSelect: "none",
  };

  const tdStyle = {
    border: "1px solid #ddd",
    padding: "12px",
    textAlign: "center",
  };

  return (
    <div style={{ width: "80%", margin: "20px auto", textAlign: "center" }}>
      <input
        type="text"
        placeholder="Search by name or department"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          marginBottom: "15px",
          padding: "10px",
          width: "100%",
          maxWidth: "400px",
          fontSize: "16px",
        }}
      />

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle} onClick={() => sortBy("name")}>
              Name{getSortIndicator("name")}
            </th>
            <th style={thStyle} onClick={() => sortBy("dept")}>
              Department{getSortIndicator("dept")}
            </th>
            <th style={thStyle} onClick={() => sortBy("salary")}>
              Salary{getSortIndicator("salary")}
            </th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ padding: "20px" }}>
                No results found.
              </td>
            </tr>
          ) : (
            filteredEmployees.map((e, i) => (
              <tr
                key={i}
                style={{
                  background: i % 2 ? "#f9f9f9" : "#fff",
                  cursor: "default",
                }}
                onMouseEnter={(ev) =>
                  (ev.currentTarget.style.background = "#e6f7ff")
                }
                onMouseLeave={(ev) =>
                  (ev.currentTarget.style.background = i % 2 ? "#f9f9f9" : "#fff")
                }
              >
                <td style={tdStyle}>{e.name}</td>
                <td style={tdStyle}>{e.dept}</td>
                <td style={tdStyle}>${e.salary.toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
