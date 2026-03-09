import { useEffect, useState } from "react";
import { getFutureVoistlused } from "../services/api";

export default function Voistlused() {
  const [futureVoistlused, setFutureVoistlused] = useState([]);

  useEffect(() => {
    getFutureVoistlused().then(setFutureVoistlused);
  }, []);

  return (
    <div>
      <h2 className="text-2xl mb-2">Tulevased võistlused</h2>
      {futureVoistlused.length === 0 ? (
        <p>Praegu pole tulevasi võistlusi.</p>
      ) : (
        <ul>
          {futureVoistlused.map((v) => (
            <li key={v.id}>
              <strong>{v.nimi}</strong> — {v.koht} ({v.kuupäev})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}