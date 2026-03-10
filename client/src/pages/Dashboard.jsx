import { useAuth } from "../context/AuthContext";

const Dashboard = () => {

  const { user, logout, loading } = useAuth();

  if (loading) {
    return <h3>Loading...</h3>;
  }

  if (!user) {
    return <h3>Please login first</h3>;
  }

  return (

    <div style={{padding:"30px"}}>

      <h1>Dashboard</h1>

      <h2>Welcome {user.name}</h2>

      <p>Email: {user.email}</p>

      <button onClick={logout}>
        Logout
      </button>

    </div>

  );
};

export default Dashboard;