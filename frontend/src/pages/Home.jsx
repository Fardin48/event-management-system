import { useEffect, useState } from 'react';
import api from '../api';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import EventCard from '../components/EventCard';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');

  const load = async () => {
    const params = { upcoming: true };
    if (q) params.q = q;
    if (category) params.category = category;
    const { data } = await api.get('/events', { params });
    setEvents(data);
  };

  useEffect(() => { load(); }, []); // initial
  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); }, [q, category]);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <SearchBar q={q} setQ={setQ} />
      <FilterBar category={category} setCategory={setCategory} />
      <div style={{ display:'grid', gap:12 }}>
        {events.map(e => <EventCard key={e._id} event={e} />)}
        {events.length===0 && <div>No upcoming events found.</div>}
      </div>
    </div>
  );
}
