import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <h1>Student Report System</h1>

      <h3>Frontend Project using ReactJS</h3>

      <Link to="/login">
        <button>Login</button>
      </Link>

    </div>
  );
}

export default Home;