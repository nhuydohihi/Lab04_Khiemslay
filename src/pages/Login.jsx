import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const userRef = useRef(null); // Ref cho input
  const { login } = useAuth();
  const navigate = useNavigate();

  // Focus input khi mount (Bonus Section 8)
  useEffect(() => {
    userRef.current.focus();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Giả lập login thành công
    if (formData.username) {
      login(formData.username);
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-container">
      <h2 style={{ textAlign: 'center' }}>Welcome Back</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input
            ref={userRef}
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter any username"
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter any password"
          />
        </div>
        <button type="submit" style={{ width: '100%' }}>Log In</button>
      </form>
    </div>
  );
}