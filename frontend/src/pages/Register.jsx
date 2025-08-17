import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { saveAuth } from '../auth';

export default function Register() {
  const [name, setName] = useState('Test User');
  const [email, setEmail] = useState('user@example.com');
  const [password, setPassword] = useState('password');
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      saveAuth(data);
      nav('/');
    } catch (e) {
      setErr(e.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={submit} style={{ display:'grid', gap:10, maxWidth:360 }}>
      <h3>Create account</h3>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
      <button>Sign up</button>
      {err && <div style={{ color:'crimson' }}>{err}</div>}
    </form>
  );
}
