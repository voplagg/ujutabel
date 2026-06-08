import { useState, useEffect } from "react";
import { getDistantsid, addDistants, updateDistants, deleteDistants } from "../services/api";

export default function Distantsid() {
  const [distantsid, setDistantsid] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    nimi: "",
    meetrit: "",
    viis: ""
  });

  useEffect(() => {
    loadDistantsid();
  }, []);

  const loadDistantsid = async () => {
    setLoading(true);
    const data = await getDistantsid();
    setDistantsid(data);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editing) {
      await updateDistants(editing.id, formData);
    } else {
      await addDistants(formData);
    }
    setShowForm(false);
    setEditing(null);
    setFormData({ nimi: "", meetrit: "", viis: "" });
    loadDistantsid();
  };

  const handleEdit = (distants) => {
    setEditing(distants);
    setFormData({
      nimi: distants.nimi,
      meetrit: distants.meetrit,
      viis: distants.viis || ""
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Kas oled kindel, et soovid selle distantsi kustutada?")) {
      await deleteDistants(id);
      loadDistantsid();
    }
  };

  const getViisIcon = (viis) => {
    switch(viis?.toLowerCase()) {
      case "vabalt": return "";
      case "rinnuli": return "";
      case "selili": return "";
      case "liblikas": return "";
      default: return "";
    }
  };

  if (loading) return <div className="loading">Laen...</div>;

  return (
    <div className="distantsid-container">
      <div className="header-section">
        <h2>Ujumisdistantsid</h2>
        <button className="btn-add" onClick={() => { setShowForm(true); setEditing(null); setFormData({ nimi: "", meetrit: "", viis: "" }); }}>
          + Lisa distants
        </button>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            <h3>{editing ? "Muuda distantsi" : "Lisa uus distants"}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Distantsi nimi</label>
                <input
                  type="text"
                  required
                  value={formData.nimi}
                  onChange={(e) => setFormData({ ...formData, nimi: e.target.value })}
                  placeholder="Nt: 50m vabalt"
                />
              </div>
              <div className="form-group">
                <label>Meetrit</label>
                <input
                  type="number"
                  required
                  value={formData.meetrit}
                  onChange={(e) => setFormData({ ...formData, meetrit: e.target.value })}
                  placeholder="50"
                />
              </div>
              <div className="form-group">
                <label>Ujumisviis</label>
                <select value={formData.viis} onChange={(e) => setFormData({ ...formData, viis: e.target.value })}>
                  <option value="">Vali...</option>
                  <option value="vabalt">Vabalt</option>
                  <option value="rinnuli">Rinnuli</option>
                  <option value="selili">Selili</option>
                  <option value="liblikas">Liblikas</option>
                </select>
              </div>
              <button type="submit" className="btn-submit">{editing ? "Salvesta" : "Lisa"}</button>
            </form>
          </div>
        </div>
      )}

      <div className="distantsid-grid">
        {distantsid.map(distants => (
          <div key={distants.id} className="distants-card">
            <div className="distants-icon">{getViisIcon(distants.viis)}</div>
            <div className="distants-info">
              <h3>{distants.nimi}</h3>
              <p>{distants.meetrit} m - {distants.viis || "segavorm"}</p>
            </div>
            <div className="distants-actions">
              <button className="btn-edit" onClick={() => handleEdit(distants)}>kirjuta</button>
              <button className="btn-delete" onClick={() => handleDelete(distants.id)}>kustuta</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}