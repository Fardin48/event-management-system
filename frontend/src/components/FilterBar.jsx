export default function FilterBar({ category, setCategory }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {['', 'seminar', 'fest', 'workshop'].map((c) => {
        const active = category === c;
        return (
          <button
            key={c || 'all'}
            onClick={() => setCategory(c)}
            style={{
              padding: '6px 10px',
              border: '1px solid',
              borderColor: active ? '#0a7d00' : '#ddd',
              borderRadius: 6,
              background: active ? '#e8f7ec' : '#fff',
              color: '#111',              // <-- force dark text on light bg
              fontWeight: active ? 600 : 400
            }}
          >
            {c || 'All'}
          </button>
        );
      })}
    </div>
  );
}
