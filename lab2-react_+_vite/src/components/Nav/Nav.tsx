// This component renders the navigation bar with links to different sections of the application.
import { Link } from "react-router-dom";
import "./Nav.css";

function Nav() {
  return (
    <nav>
      <div className="page-links">
        <span><Link to="/employees">Employees</Link></span>
        <span><Link to="/organization">Organization</Link></span>
      </div>
    </nav>
  );
}

export default Nav;