import { useState, useEffect } from "react";
import { getTulemused, addTulemus, updateTulemus, deleteTulemus, getCompetitions, getSportlased, getDistantsid } from "../services/api";

export default function Tulemused() {
  const [tulemused, setTulemused] = useState([]);
  const [voistlused, setVoistlused] = useState([]);
  const [sportlased, setSportlased] = useState([]);
  const [distantsid, setDistantsid] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedVoistlus, setSelectedVoistlus] = useState("");
  const [formData, setFormData] = useState({
    voistlus_id: "",
    sportlane_id: "",
    distants_id: "",
    aeg: "",
    koht: ""
  });

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    const [tulemusedData, voistlusedData, sportlasedData, distantsidData] = await Promise.all([
      getTulemused(),
      getCompetitions(),
      getSportlased(),
      getDistantsid()
    ]);
    setTulemused(tulemusedData);
    setVoistlused(voistlusedData);
    setSportlased(sportlasedData);
    setDistantsid(distantsidData);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateTulemus(editing.id, formData);
    } else {
      await addTulemus(formData);
    }
    setShowForm(false);
    setEditing(null);
    setFormData({ voistlus_id: "", sportlane_id: "", distants_id: "", aeg: "", koht: "" });
    loadAllData();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Kas oled kindel, et soovid selle tulemuse kustutada?")) {
      await deleteTulemus(id);
      loadAllData();
    }
  };

  const formatAeg = (aeg) => {
    if (!aeg) return "-";
    const minutid = Math.floor(aeg / 60);
    const sekundid = (aeg % 60).toFixed(2);
    return minutid > 0 ? `${minutid}:${sekundid.toString().padStart(5, '0')}` : `${sekundid}s`;
  };

  const filteredTulemused = selectedVoistlus 
    ? tulemused.filter(t => t.voistlus_id == selectedVoistlus)
    : tulemused;

  const getSportlaneNimi = (id) => {
    const sportlane = sportlased.find(s => s.id == id);
    return sportlane ? `${sportlane.nimi} ${sportlane.perenimi}` : "-";
  };

  const getDistantsNimi = (id) => {
    const distants = distantsid.find(d => d.id == id);
    return distants ? distants.nimi : "-";
  };

  if (loading) return <div className="loading">Laen...</div>;

  return (
    <div className="tulemused-container">
      <div className="header-section">
        <h2>⏱️ Tulemused</h2>
        <button className="btn-add" onClick={() => { setShowForm(true); setEditing(null); setFormData({ voistlus_id: "", sportlane_id: "", distants_id: "", aeg: "", koht: "" }); }}>
          + Lisa tulemus
        </button>
      </div>

      <div className="filter-section">
        <label>Filtreeri võistluse järgi:</label>
        <select value={selectedVoistlus} onChange={(e) => setSelectedVoistlus(e.target.value)}>
          <option value="">Kõik võistlused</option>
          {voistlused.map(v => (
            <option key={v.id} value={v.id}>{v.nimi}</option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            <h3>{editing ? "Muuda tulemust" : "Lisa uus tulemus"}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Võistlus</label>
                <select required value={formData.voistlus_id} onChange={(e) => setFormData({ ...formData, voistlus_id: e.target.value })}>
                  <option value="">Vali võistlus</option>
                  {voistlused.map(v => (
                    <option key={v.id} value={v.id}>{v.nimi}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Sportlane</label>
                <select required value={formData.sportlane_id} onChange={(e) => setFormData({ ...formData, sportlane_id: e.target.value })}>
                  <option value="">Vali sportlane</option>
                  {sportlased.map(s => (
                    <option key={s.id} value={s.id}>{s.nimi} {s.perenimi}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Distants</label>
                <select required value={formData.distants_id} onChange={(e) => setFormData({ ...formData, distants_id: e.target.value })}>
                  <option value="">Vali distants</option>
                  {distantsid.map(d => (
                    <option key={d.id} value={d.id}>{d.nimi}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Aeg (sekundites)</label>
                <input type="number" step="0.001" required value={formData.aeg} onChange={(e) => setFormData({ ...formData, aeg: e.target.value })} placeholder="25.5" />
              </div>
              <div className="form-group">
                <label>Koht</label>
                <input type="number" value={formData.koht} onChange={(e) => setFormData({ ...formData, koht: e.target.value })} placeholder="1" />
              </div>
              <button type="submit" className="btn-submit">{editing ? "Salvesta" : "Lisa"}</button>
            </form>
          </div>
        </div>
      )}

      <div className="tulemused-table">
        <table>
          <thead>
            <tr>
              <th>Võistlus</th>
              <th>Sportlane</th>
              <th>Distants</th>
              <th>Aeg</th>
              <th>Koht</th>
              <th>Tegevused</th>
            </tr>
          </thead>
          <tbody>
            {filteredTulemused.map(tulemus => (
              <tr key={tulemus.id}>
                <td>{voistlused.find(v => v.id == tulemus.voistlus_id)?.nimi || "-"}</td>
                <td>{getSportlaneNimi(tulemus.sportlane_id)}</td>
                <td>{getDistantsNimi(tulemus.distants_id)}</td>
                <td className="aeg">{formatAeg(tulemus.aeg)}</td>
                <td>{tulemus.koht || "-"}</td>
                <td className="actions">
                  <button className="btn-edit" onClick={() => { setEditing(tulemus); setFormData(tulemus); setShowForm(true); }}>✏️</button>
                  <button className="btn-delete" onClick={() => handleDelete(tulemus.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}