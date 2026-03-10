import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    // Mock user (simulate backend)
    const userData = {
      name: "Sowmya",
      email: email
    };

    const token = "sample-jwt-token";

    login(userData, token);

  };

  return (

    <div style={{padding:"30px"}}>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
        />

        <br/><br/>

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />

        <br/><br/>

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
};

export default Login;