import { useNavigate } from 'react-router-dom';
import { FaTasks } from "react-icons/fa";

function Login() {
  const Navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    Navigate("/Task");
  }

  return (
    <>
      <div className="home-container">
        <h1><FaTasks size={35} color="#6213ebff"/> TaskFlow</h1>
      <p>Manage your tasks efficiently</p>
      <div className="login-container">
        <div className="login-form-container">
          <div>
          <h2>Welcome</h2>
          <p>Sign in to your account or create a new one</p>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Email</label>
              <input type="text" placeholder="test@gmail.com" required />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="Enter password" required />
            </div>
            <button type="submit" className="login-button">Create Account</button>
          </form>
        </div>
      </div>
      </div>
    </>
  );
}

export default Login;