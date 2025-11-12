import { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  // Load user data when page loads
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("RegisterUser"));
    if (storedUser) {
      setUser(storedUser);
      setFormData(storedUser);
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Save Changes
  const handleSave = () => {
    localStorage.setItem("RegisterUser", JSON.stringify(formData));
    setUser(formData);
    setIsEditing(false);
  };

  // Handle Cancel Edit
  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("RegisterUser");
    window.location.reload();
  };

  if (!user) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h4>No user data found. Please register or login first.</h4>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card mx-auto shadow p-4" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4 text-primary">User Profile</h3>

        {!isEditing ? (
          <>
            <div className="mb-3">
              <strong>Full Name:</strong>
              <p>{user.name}</p>
            </div>
            <div className="mb-3">
              <strong>Email:</strong>
              <p>{user.email}</p>
            </div>
            <div className="mb-3">
              <strong>Mobile:</strong>
              <p>{user.mobile}</p>
            </div>

            <div className="text-center">
              <button
                className="btn btn-secondary me-3"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </button>
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Mobile</label>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="form-control"
                maxLength="10"
              />
            </div>

            <div className="text-center">
              <button className="btn btn-success me-3" onClick={handleSave}>
                Save Changes
              </button>
              <button className="btn btn-warning" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Profile;
