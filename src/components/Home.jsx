import { useAuth } from '../contexts/AuthContext';
import Login from './Login';
import Products from './Products';
import AddProduct from './AddProduct';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      {!user ? (
        <div className="auth-section">
          <Login />
        </div>
      ) : (
        <div className="content-section">
          <AddProduct onProductAdded={() => {}} />
          <Products />
        </div>
      )}
    </div>
  );
};

export default Home;