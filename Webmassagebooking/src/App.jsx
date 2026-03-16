import HomePage from './HomePage'
import BookingPage from './BookingPage'
import BookingDetailsPage from './BookingDetailsPage'
import LoginPage from './LoginPage'
import RegisterPage from './RegisterPage'
import ProfilePage from './ProfilePage'
import AdminDashboard from './AdminDashboard'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import './index.css'

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <div key={location.pathname} className="page-transition">
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/booking/details" element={<BookingDetailsPage />} />
      </Routes>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  )
}

export default App
