import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-link">React Axios Template</Link>
      </div>
      
      <div className="navbar-menu">
        {user ? (
          <>
            <div className="navbar-item">Welcome, {user?.email}</div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <div className="navbar-item">Please login</div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;