import { useEffect, useState } from "react";
import CompetitionList from "./components/CompetitionList";
import Voistlused from "./components/voistlused";
import { getCompetitions } from "./services/api";

export default function App() {
  const [competitions, setCompetitions] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    getCompetitions().then(setCompetitions);
  }, []);

  return (
    <div className="tabel">
      <h1 className="ujuedetabel">Ujujate Edetabel</h1>
      <div className="tabel2">
        <button
          className="pealeht"
          onClick={() => setCurrentPage("pealeht")}
        >
          Pealeht
        </button>
        <button
          className="vostlused"
          onClick={() => setCurrentPage("voistlused")}
        >
          Võistlused
        </button>
      </div>
      {currentPage === "pealeht" && <CompetitionList competitions={competitions} />}
      {currentPage === "voistlused" && <Voistlused voistlused={competitions} />}
    </div>
  );
}