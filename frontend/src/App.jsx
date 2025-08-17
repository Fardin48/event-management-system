import { Routes, Route, Navigate } from 'react-router-dom';
import Nav from './components/Nav';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { getUser } from './auth';

const Private = ({ children }) => getUser() ? children : <Navigate to="/login" replace />;

export default function App() {
  return (
    <div className="app">
      <Nav />
      <div className="container" style={{ maxWidth: 960, margin: '1rem auto', padding: '0 1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Private><Dashboard /></Private>} />
        </Routes>
      </div>
    </div>
  );
}
