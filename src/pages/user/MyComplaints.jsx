import { useEffect, useState } from "react";
import axios from "axios";
import UserSidebar from "../../components/UserSidebar";

function MyComplaints() {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/complaints"
      );

      const userName =
        localStorage.getItem("username") || "Balakumar";

      const myComplaints = response.data.filter(
        (c) => c.userName === userName
      );

      setComplaints(myComplaints);

    } catch (error) {
      console.log(error);
    }

  };

  return (

    <div className="d-flex">

      <UserSidebar />

      <div className="container-fluid p-4">

        <h2 className="mb-4">My Complaints</h2>

        <div className="card shadow">

          <div className="card-body">

            <table className="table table-bordered">

              <thead className="table-dark">

                <tr>

                  <th>Subject</th>

                  <th>Category</th>

                  <th>Priority</th>

                  <th>Status</th>

                  <th>Admin Reply</th>

                </tr>

              </thead>

              <tbody>

                {complaints.length > 0 ? (

                  complaints.map((c) => (

                    <tr key={c.complaintId}>

                      <td>{c.subject}</td>

                      <td>{c.category}</td>

                      <td>{c.priority}</td>

                      <td>{c.status}</td>

                      <td>{c.adminReply}</td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No Complaints Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );
}

export default MyComplaints;