import { useState } from "react";
import "./login.css";
import { login } from "../../services/fauthService";

function Login({ setUserRole }) {
  console.log("LOGIN COMPONENT RUNNING");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    if (e) e.preventDefault(); 
    
    if (!email || !password) {
      alert("Please enter Email and Password");
      return;
    }

    try {
      setLoading(true);

      const { data } = await login(email, password);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setUserRole(data.user.role);

    } catch (error) {
      console.log(error);
      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Login Failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        {loading ? (
          <div className="loading-content">
            <div className="flower">🌸</div>
            <div className="loader"></div>
            <h2>Loading Dashboard...</h2>
            <p>Please wait while we authenticate you</p>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            <h1>DashCorp</h1>
            <p>Corporate Project Management System</p>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;