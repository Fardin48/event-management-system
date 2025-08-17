import { useEffect, useState } from 'react';
import api from '../api';
import dayjs from 'dayjs';

export default function Dashboard() {
  const [regs, setRegs] = useState([]);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const { data } = await api.get('/registrations/me');
    setRegs(data);
  };
  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    try {
      const { data } = await api.delete(`/registrations/${id}`);
      setMsg(data.message);
      load();
    } catch (e) {
      setMsg(e.response?.data?.message || 'Cancel failed');
    }
  };

  return (
    <div style={{ display:'grid', gap:12 }}>
      <h3>My Registrations</h3>
      {msg && <div style={{ color: msg.includes('failed') ? 'crimson' : '#0a7d00' }}>{msg}</div>}
      {regs.length === 0 && <div>No registrations yet.</div>}
      {regs.map(r => (
        <div key={r._id} style={{ border:'1px solid #eee', borderRadius:8, padding:10 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <div>
              <strong>{r.event?.title}</strong>
              <div style={{ color:'#666', fontSize:14 }}>
                {dayjs(r.event?.startAt).format('MMM D, YYYY h:mm A')} • {r.event?.location} • {r.event?.category}
              </div>
              <div style={{ fontSize:13, marginTop:4 }}>Status: {r.status}</div>
            </div>
            {r.status === 'active' && (
              <button onClick={() => cancel(r._id)} style={{ padding:'6px 10px' }}>
                Cancel
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
