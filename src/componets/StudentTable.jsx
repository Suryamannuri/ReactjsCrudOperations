import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const StudentTable = () => {
  const [students, setStudents] = useState("");
  const navigate = useNavigate();
  const DisplayDetails = (id) => {
    navigate("/view/" + id);
  };

  const EditDetails = (id) => {
    navigate("/edit/" + id);
  };
  const RemoveDetails = (id) => {
    if (window.confirm("Are Your Sure To Want to Delete This Data!!!")) {
      fetch("http://localhost:8001/students/" + id, {
        method: "DELETE",
      })
        .then((res) => {
          alert(" Remove Student Data SucessFully!!!");
          // navigate("/");
          window.location.reload();
        })
        .catch((err) => console.log(err.message));
    }
  };

  useEffect(() => {
    fetch("http://localhost:8001/students")
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.log(err.message));
  }, []);
  return (
    <div>
      <div id="total1">
        <h1 className="Heading">Student Records</h1>
        <div>
          <button className="btn1">
            <Link to="/create" id="l">
              Create Student
            </Link>
          </button>
          <table className="student-table">
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Name</th>
                <th>Place</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students &&
                students.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.place}</td>
                    <td>{item.phone}</td>
                    <td>
                      <button onClick={() => DisplayDetails(item.id)}>
                        view
                      </button>
                      <button
                        onClick={() => {
                          EditDetails(item.id);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          RemoveDetails(item.id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentTable;
