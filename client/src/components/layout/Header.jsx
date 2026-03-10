import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const Header = () => {

  const { user, logout } = useAuth();

  return (

    <nav style={{padding:"15px", background:"#eee"}}>

      <Link to="/" style={{marginRight:"20px"}}>Home</Link>

      {user ? (
        <>
          <span style={{marginRight:"20px"}}>
            Welcome {user.name}
          </span>

          <button onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login" style={{marginRight:"15px"}}>Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}

    </nav>

  );
};

export default Header;