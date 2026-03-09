export default function CompetitionList({ competitions }) {
  return (
    <div className="list">
      {competitions.map(c => (
        <div key={c.id} className="p-4 border rounded-xl shadow">
          <h2 className="text-xl font-semibold">{c.name}</h2>
          <p>{c.location}</p>
        </div>
      ))}
    </div>
  );
}