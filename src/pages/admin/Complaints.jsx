import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../../components/Sidebar";

function Complaints() {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const response = await axios.get("http://localhost:8080/api/complaints");
    setComplaints(response.data);
  };

  const handleReplyChange = (id, value) => {
    setComplaints(
      complaints.map((c) =>
        c.complaintId === id
          ? { ...c, adminReply: value }
          : c
      )
    );
  };

  const saveReply = async (complaint) => {

    await axios.put(
      `http://localhost:8080/api/complaints/${complaint.complaintId}`,
      {
        ...complaint,
        status: "Resolved"
      }
    );

    alert("Reply Sent Successfully");

    fetchComplaints();
  };

  return (
    <div className="d-flex">

      <Sidebar />

      <div className="container-fluid p-4">

        <h2 className="mb-4">Complaints</h2>

        <div className="card shadow">

          <div className="card-body">

            <table className="table table-bordered table-hover">

              <thead className="table-dark">

                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Subject</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Reply</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {complaints.map((complaint) => (

                  <tr key={complaint.complaintId}>

                    <td>{complaint.complaintId}</td>

                    <td>{complaint.userName}</td>

                    <td>{complaint.subject}</td>

                    <td>{complaint.category}</td>

                    <td>{complaint.priority}</td>

                    <td>{complaint.description}</td>

                    <td>{complaint.status}</td>

                    <td>

                      <textarea
                        className="form-control"
                        rows="2"
                        value={complaint.adminReply || ""}
                        onChange={(e) =>
                          handleReplyChange(
                            complaint.complaintId,
                            e.target.value
                          )
                        }
                      />

                    </td>

                    <td>

                      <button
                        className="btn btn-success"
                        onClick={() => saveReply(complaint)}
                      >
                        Send
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Complaints;