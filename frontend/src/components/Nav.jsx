import { Link, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../auth';

export default function Nav() {
  const user = getUser();
  const nav = useNavigate();
  return (
    <nav style={{ borderBottom: '1px solid #eee', padding: '0.75rem 1rem' }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/">Events</Link>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <Link to="/dashboard">My Registrations</Link>
              <button onClick={() => { logout(); nav('/'); }} style={{ padding: '4px 10px' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
