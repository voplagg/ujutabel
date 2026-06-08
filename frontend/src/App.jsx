import { useEffect, useState } from "react";
import CompetitionList from "./components/CompetitionList";
import Voistlused from "./components/voistlused";
import Distantsid from "./components/distantsid";
import Tulemused from "./components/tulemused";
import Edetabel from "./components/edetabel";
import { getCompetitions } from "./services/api";

export default function App() {
  const [competitions, setCompetitions] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    getCompetitions().then(setCompetitions);
  }, []);

  const totalCompetitions = competitions.length;
  const upcomingCompetitions = competitions.filter(comp => new Date(comp.kuupaev) > new Date()).length;

  return (
    <div className="app">
      <h1 className="ujuedetabel">Ujujate Edetabel</h1>
      
      <div className="navigation">
        <button 
          className={currentPage === "home" ? "active" : ""} 
          onClick={() => setCurrentPage("home")}
        >
          🏠 Pealeht
        </button>
        <button 
          className={currentPage === "voistlused" ? "active" : ""} 
          onClick={() => setCurrentPage("voistlused")}
        >
          🏆 Võistlused
        </button>
        <button 
          className={currentPage === "distantsid" ? "active" : ""} 
          onClick={() => setCurrentPage("distantsid")}
        >
          📏 Distantsid
        </button>
        <button 
          className={currentPage === "tulemused" ? "active" : ""} 
          onClick={() => setCurrentPage("tulemused")}
        >
          ⏱️ Tulemused
        </button>
        <button 
          className={currentPage === "edetabel" ? "active" : ""} 
          onClick={() => setCurrentPage("edetabel")}
        >
          📊 Edetabel
        </button>
      </div>

      {currentPage === "home" && (
        <div className="home-page">
          <div className="welcome-section">
            <h2>Tere tulemast ujumise edetabelisse!</h2>
            <p>Siit leiad kõik Eesti ujumisvõistlused, tulemused ja sportlaste edetabelid.</p>
          </div>

          <div className="stats-section">
            <div className="stat-card">
              <h3>🏆 Võistlusi kokku</h3>
              <p className="stat-number">{totalCompetitions}</p>
            </div>
            <div className="stat-card">
              <h3>📅 Eelseisvaid võistlusi</h3>
              <p className="stat-number">{upcomingCompetitions}</p>
            </div>
            <div className="stat-card">
              <h3>📊 Distantsid</h3>
              <p className="stat-number">6+</p>
            </div>
          </div>

          <div className="recent-competitions">
            <h3>Viimased võistlused</h3>
            <CompetitionList competitions={competitions.slice(0, 5)} />
          </div>
        </div>
      )}
      
      {currentPage === "voistlused" && <Voistlused voistlused={competitions} />}
      {currentPage === "distantsid" && <Distantsid />}
      {currentPage === "tulemused" && <Tulemused />}
      {currentPage === "edetabel" && <Edetabel />}
    </div>
  );
}