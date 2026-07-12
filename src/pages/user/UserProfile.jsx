import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function UserProfile() {
const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    membership: ""
  });

  useEffect(() => {

    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (loggedUser) {
      setUser(loggedUser);
    }

  }, []);

  return (
    <div className="container mt-4">

      <h1>My Profile</h1>

      <div className="card shadow p-4 mt-4">

        <h4>Personal Information</h4>

        <hr />

        <p><strong>Name:</strong> {user.name}</p>

        <p><strong>Email:</strong> {user.email}</p>

        <p><strong>Phone:</strong> {user.phone}</p>

        <p><strong>Membership:</strong> {user.membership}</p>

        <button
  className="btn btn-primary"
  onClick={() => navigate("/edit-profile")}
>
  Edit Profile
</button>

      </div>

    </div>
  );
}

export default UserProfile;