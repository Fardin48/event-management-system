import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { getUser } from '../auth';
import dayjs from 'dayjs';

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  useEffect(() => { (async () => {
    const { data } = await api.get(`/events/${id}`);
    setEvent(data);
  })(); }, [id]);

  const register = async () => {
    try {
      if (!getUser()) { nav('/login'); return; }
      const { data } = await api.post('/registrations', { eventId: id });
      setMsg(data.message || 'Registered successfully');
    } catch (e) {
      setMsg(e.response?.data?.message || 'Failed to register');
    }
  };

  if (!event) return <div>Loading...</div>;

  return (
    <div style={{ display:'grid', gap:12 }}>
      <h2>{event.title}</h2>
      <div style={{ color:'#666' }}>
        {dayjs(event.startAt).format('MMM D, YYYY h:mm A')} • {event.location} • {event.category}
      </div>
      {event.posterUrl && <img src={event.posterUrl} alt="" style={{ maxWidth: '100%', borderRadius: 8 }} />}
      <p>{event.description}</p>

      <button onClick={register} style={{ padding:'8px 12px', border:'1px solid #ddd', borderRadius:6 }}>
        Register
      </button>
      {msg && <div style={{ color:'#0a7d00' }}>{msg}</div>}
    </div>
  );
}
