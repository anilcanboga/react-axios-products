import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider,useAuth } from './contexts/AuthContext';
import { Navbar, Home, ProductDetail } from './components';
import './App.css';

// Protected route component
const ProtectedRoute = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  return <Outlet />;
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

// Separate component to use useAuth hook inside AuthProvider context
function AppContent() {
  return (
    <Router>
      <div className="app">
        <ToastContainer position="top-right" autoClose={3000} />
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Protected routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/product/:id" element={<ProductDetail />} />
            </Route>
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
