import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { Eye, EyeOff, Github, Chrome } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/users/register", formData);
      if (data.success) {
        navigate("/profile");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <img src="/vite.svg" alt="Logo" className="logo" />
        <h1>Let's Catch Big Dreams!</h1>
        <p className="subtitle">Pursue your dreams passionately and strive to achieve your goals every day.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Username</label>
            <input 
              name="name" 
              type="text" 
              placeholder="Input Username" 
              required 
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          
          <div className="field">
            <label>Email</label>
            <input 
              name="email" 
              type="email" 
              placeholder="Input your email" 
              required 
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="field">
            <label>Password</label>
            <div className="input-container">
              <input 
                name="password" 
                type={showPassword ? "text" : "password"} 
                placeholder="Input your password" 
                required 
                value={formData.password}
                onChange={handleChange}
              />
              <div 
                style={{ position: "absolute", right: "12px", top: "12px", cursor: "pointer", color: "#666" }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>
            </div>
            {error && <p className="error-msg">{error}</p>}
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        <div className="divider"><span>or continue with</span></div>

        <div className="social-auth">
          <button className="social-btn"><Chrome size={18} /> Google</button>
          <button className="social-btn"><Github size={18} /> GitHub</button>
        </div>

        <p className="footer-text">
          Do have an account? <Link to="/login"><span>Sign In</span></Link>
        </p>
      </div>

      <div className="auth-right">
        <img src="/assets/campus-connect.jpg" alt="Campus Connect illustration" />
        <div className="auth-right-overlay">
          <h2>Build Your Student Community</h2>
          <p style={{ fontSize: "14px", marginTop: "8px", opacity: 0.9 }}>
            Become part of our vibrant community of dedicated students. Dive into the world of collaboration and embark on your exciting journey today.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
