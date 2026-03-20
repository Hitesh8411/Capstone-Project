import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { Eye, EyeOff, Github, Chrome } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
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
      const { data } = await api.post("/users/login", formData);
      if (data.success) {
        navigate("/profile");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <img src="/vite.svg" alt="Logo" className="logo" />
        <h1>Welcome Back!</h1>
        <p className="subtitle">Sign in to continue your journey and catch your biggest dreams today.</p>
        
        <form onSubmit={handleSubmit}>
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
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="divider"><span>or continue with</span></div>

        <div className="social-auth">
          <button className="social-btn"><Chrome size={18} /> Google</button>
          <button className="social-btn"><Github size={18} /> GitHub</button>
        </div>

        <p className="footer-text">
          Don't have an account? <Link to="/register"><span>Sign Up</span></Link>
        </p>
      </div>

      <div className="auth-right">
        <img src="/assets/campus-connect.jpg" alt="Campus Connect illustration" />
        <div className="auth-right-overlay">
          <h2>Connect Your Campus Life</h2>
          <p style={{ fontSize: "14px", marginTop: "8px", opacity: 0.9 }}>
            Join thousands of students who are building their community and sharing ideas. Your next big collaboration is just a click away.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
