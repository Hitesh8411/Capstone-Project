import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await api.get("/users/profile");
        setUser(data.user);
      } catch (err) {
        setError("Please login to see your profile.");
        setTimeout(() => navigate("/login"), 2000);
      }
    };
    fetchUser();
  }, [navigate]);

  if (error) return <div style={{ padding: "40px", textAlign: "center", color: "red" }}>{error}</div>;
  if (!user) return <div style={{ padding: "40px", textAlign: "center" }}>Loading your profile...</div>;

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto", background: "white", borderRadius: "20px", boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}>
      <h1 style={{ color: "#FF8A00", marginBottom: "20px" }}>Your Profile</h1>
      <div style={{ lineHeight: "2", fontSize: "18px" }}>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> <span style={{ textTransform: "capitalize", background: "#E8F4FF", padding: "4px 12px", borderRadius: "20px", fontSize: "14px", color: "#0075FF" }}>{user.role}</span></p>
      </div>
      <button 
        onClick={() => {
          // Simplistic logout for demo: remove cookies/navigate
          document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
          navigate("/login");
        }}
        className="submit-btn" 
        style={{ marginTop: "30px", width: "auto", padding: "12px 24px" }}
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
