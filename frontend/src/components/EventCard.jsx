import { Link } from 'react-router-dom';
import dayjs from 'dayjs';

export default function EventCard({ event }) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 8, padding: 12, display: 'flex', gap: 12 }}>
      {event.posterUrl ? (
        <img alt="" src={event.posterUrl} style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 6 }} />
      ) : (
        <div style={{ width:120, height:80, background:'#fafafa', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center' }}>
          Poster
        </div>
      )}
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '4px 0' }}>{event.title}</h3>
        <div style={{ color:'#666', fontSize:14 }}>
          {dayjs(event.startAt).format('MMM D, YYYY h:mm A')} • {event.location} • {event.category}
        </div>
        <p style={{ marginTop: 6, color:'#444' }}>{event.description.slice(0, 120)}{event.description.length>120?'…':''}</p>
        <Link to={`/events/${event._id}`} style={{ fontSize: 14 }}>View details</Link>
      </div>
    </div>
  );
}
