import { useState } from "react";

export default function Voistlused({ voistlused }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selectedCompetition, setSelectedCompetition] = useState(null);

  const currentDate = new Date();

  const filteredCompetitions = voistlused.filter(competition => {
    const matchesSearch = competition.nimi.toLowerCase().includes(searchTerm.toLowerCase());
    
    const competitionDate = new Date(competition.kuupaev);
    let matchesType = true;
    if (filterType === "upcoming") {
      matchesType = competitionDate >= currentDate;
    } else if (filterType === "past") {
      matchesType = competitionDate < currentDate;
    }
    
    return matchesSearch && matchesType;
  });

  const sortedCompetitions = [...filteredCompetitions].sort((a, b) => 
    new Date(b.kuupaev) - new Date(a.kuupaev)
  );

  const totalCompetitions = voistlused.length;
  const upcomingCount = voistlused.filter(comp => new Date(comp.kuupaev) >= currentDate).length;
  const pastCount = voistlused.filter(comp => new Date(comp.kuupaev) < currentDate).length;

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('et-EE', options);
  };

  return (
    <div className="voistlused-container">
      <div className="voistlused-header">
        <h2> Ujumisvõistlused</h2>
        <div className="stats-badges">
          <span className="badge total">📊 Kokku: {totalCompetitions}</span>
          <span className="badge upcoming">📅 Eelseisvad: {upcomingCount}</span>
          <span className="badge past">✅ Toimunud: {pastCount}</span>
        </div>
      </div>

      <div className="filters-panel">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Otsi võistlusi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filterType === "all" ? "active" : ""}`}
            onClick={() => setFilterType("all")}
          >
            Kõik võistlused
          </button>
          <button
            className={`filter-btn ${filterType === "upcoming" ? "active" : ""}`}
            onClick={() => setFilterType("upcoming")}
          >
            Eelseisvad
          </button>
          <button
            className={`filter-btn ${filterType === "past" ? "active" : ""}`}
            onClick={() => setFilterType("past")}
          >
            Toimunud
          </button>
        </div>
      </div>

      {sortedCompetitions.length === 0 ? (
        <div className="no-results">
          <p>😕 Võistlusi ei leitud</p>
        </div>
      ) : (
        <div className="competitions-grid">
          {sortedCompetitions.map((competition) => {
            const isUpcoming = new Date(competition.kuupaev) >= currentDate;
            const daysUntil = Math.ceil((new Date(competition.kuupaev) - currentDate) / (1000 * 60 * 60 * 24));
            
            return (
              <div
                key={competition.id}
                className={`competition-card ${isUpcoming ? "upcoming" : "past"}`}
                onClick={() => setSelectedCompetition(competition)}
              >
                <div className="card-header">
                  <h3>{competition.nimi}</h3>
                  <span className={`status-badge ${isUpcoming ? "upcoming" : "past"}`}>
                    {isUpcoming ? "📅 Eelseisev" : "✅ Toimunud"}
                  </span>
                </div>
                
                <div className="card-details">
                  <p><strong>📅 Kuupäev:</strong> {formatDate(competition.kuupaev)}</p>
                  <p><strong>🏊 Kursus:</strong> {competition.kursus}</p>
                  <p><strong>📍 Asukoht:</strong> {competition.linn}</p>
                  {isUpcoming && daysUntil > 0 && (
                    <p className="countdown">⏰ {daysUntil} päeva pärast</p>
                  )}
                </div>
                
                <div className="card-footer">
                  <span className="details-link">🔍 Vaata detaile →</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedCompetition && (
        <div className="modal-overlay" onClick={() => setSelectedCompetition(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCompetition(null)}>✕</button>
            <h2>{selectedCompetition.nimi}</h2>
            <div className="modal-details">
              <p><strong>📅 Kuupäev:</strong> {formatDate(selectedCompetition.kuupaev)}</p>
              <p><strong>🏊 Kursus:</strong> {selectedCompetition.kursus}</p>
              <p><strong>📍 Asukoht:</strong> {selectedCompetition.linn}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}