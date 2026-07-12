import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function EditProfile() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [membership, setMembership] = useState("");

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone);
      setMembership(user.membership);
    }

  }, []);

  const handleSave = () => {

    const updatedUser = {
      name,
      email,
      phone,
      membership
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    alert("Profile Updated Successfully!");

    navigate("/user-profile");
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2>Edit Profile</h2>

        <hr />

        <label>Name</label>

        <input
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>

        <input
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Phone Number</label>

        <input
          className="form-control mb-3"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Membership</label>

        <input
          className="form-control mb-4"
          value={membership}
          readOnly
        />

        <button
          className="btn btn-success me-3"
          onClick={handleSave}
        >
          Save Changes
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/user-profile")}
        >
          Cancel
        </button>

      </div>

    </div>
  );
}

export default EditProfile;