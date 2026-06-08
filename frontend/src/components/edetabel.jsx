import { useState, useEffect } from "react";
import { getEdetabel } from "../services/api";

export default function Edetabel() {
  const [edetabel, setEdetabel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDistants, setSelectedDistants] = useState("");
  const [distantsid, setDistantsid] = useState([]);

  useEffect(() => {
    loadEdetabel();
  }, []);

  const loadEdetabel = async () => {
    setLoading(true);
    const data = await getEdetabel();
    setEdetabel(data);
    
   
    const uniqueDistants = [...new Set(data.map(item => item.distants))];
    setDistantsid(uniqueDistants);
    setLoading(false);
  };

  const formatAeg = (aeg) => {
    if (!aeg) return "-";
    const minutid = Math.floor(aeg / 60);
    const sekundid = (aeg % 60).toFixed(2);
    return minutid > 0 ? `${minutid}:${sekundid.toString().padStart(5, '0')}` : `${sekundid}s`;
  };

  const filteredEdetabel = selectedDistants 
    ? edetabel.filter(item => item.distants === selectedDistants)
    : edetabel;

  const groupedEdetabel = filteredEdetabel.reduce((acc, item) => {
    if (!acc[item.distants]) acc[item.distants] = [];
    acc[item.distants].push(item);
    return acc;
  }, {});

  if (loading) return <div className="loading">Laen...</div>;

  return (
    <div className="edetabel-container">
      <div className="header-section">
        <h2>📊 Edetabel</h2>
        <p>Parimad ajad Eesti ujumisvõistlustel</p>
      </div>

      <div className="filter-section">
        <label>Filtreeri distantsi järgi:</label>
        <select value={selectedDistants} onChange={(e) => setSelectedDistants(e.target.value)}>
          <option value="">Kõik distantsid</option>
          {distantsid.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      {Object.keys(groupedEdetabel).map(distants => (
        <div key={distants} className="edetabel-section">
          <h3 className="distants-title">{distants}</h3>
          <div className="edetabel-table-wrapper">
            <table className="edetabel-table">
              <thead>
                <tr>
                  <th>Koht</th>
                  <th>Sportlane</th>
                  <th>Parim aeg</th>
                  <th>Võistlus</th>
                  <th>Kuupäev</th>
                </tr>
              </thead>
              <tbody>
                {groupedEdetabel[distants].map((item, index) => (
                  <tr key={index} className={index < 3 ? "top-three" : ""}>
                    <td className="koht">
                      {index === 0 && "🥇"}
                      {index === 1 && "🥈"}
                      {index === 2 && "🥉"}
                      {index > 2 && `${index + 1}.`}
                    </td>
                    <td className="sportlane">{item.sportlane}</td>
                    <td className="parim-aeg">{formatAeg(item.parim_aeg)}</td>
                    <td>{item.voistlus || "-"}</td>
                    <td>{item.kuupaev ? new Date(item.kuupaev).toLocaleDateString('et-EE') : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {filteredEdetabel.length === 0 && (
        <div className="no-results">
          <p>Edetabelis pole veel tulemusi</p>
        </div>
      )}
    </div>
  );
}