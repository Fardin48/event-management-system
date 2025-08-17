export default function SearchBar({ q, setQ }) {
  return (
    <input
      value={q}
      onChange={(e) => setQ(e.target.value)}
      placeholder="Search by title or keyword…"
      style={{ width: '100%', padding: '8px 10px', border: '1px solid #ddd', borderRadius: 6 }}
    />
  );
}
