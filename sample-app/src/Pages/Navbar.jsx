import { NavLink, useNavigate } from 'react-router-dom';
import "../Styling/stylingforparking.css";
export const Navbar = () => {
  const token = localStorage.getItem('token');
  const navigate=useNavigate()
  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate('/login');
  };
  return (
    <nav className="navbar">
      <p to="/" className="nav-logo">Smart Parking</p>
      <div className="nav-links">
        {/* NavLink automatically adds the .active class when on the route */}
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          Home
        </NavLink>

        {token ? (
          <>
            <NavLink to="/manage" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Manage
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Profile
            </NavLink>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/register" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Register
            </NavLink>
            <NavLink to="/login" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
              Login
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
};