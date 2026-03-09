export default function ResultsTable({ results }) {
  return (
    <table className="fullborder">
      <thead>
        <tr className="border">
          <th className="1">Rank</th>
          <th className="1">Ujuja</th>
          <th className="1">Kaugus</th>
          <th className="1">Aeg</th>
        </tr>
      </thead>
      <tbody>
        {results.map((r, i) => (
          <tr key={i}>
            <td className="1">{i + 1}</td>
            <td className="1">{r.athlete}</td>
            <td className="1">{r.distance}</td>
            <td className="1">{r.time}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}