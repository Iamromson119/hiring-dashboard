import { useEffect, useState } from "react";
import AddForm from "./components/AddForm.jsx";
import Board from "./components/Board.jsx";

const API = "http://localhost:5000/candidates";

export default function App() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCandidates = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setCandidates(data);
    setLoading(false);
  };

  useEffect(() => {
    loadCandidates();
  }, []);

  const addCandidate = async (candidate) => {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(candidate)
    });
    loadCandidates();
  };

  const updateStage = async (id, stage) => {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage })
    });
    loadCandidates();
  };

  const deleteCandidate = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadCandidates();
  };

  return (
    <div className="app">
      <header>
        <h1>Hiring Dashboard</h1>
        <p>{candidates.length} candidate{candidates.length === 1 ? "" : "s"} in the pipeline</p>
      </header>

      <AddForm onAdd={addCandidate} />

      {loading ? (
        <p className="loading">Loading candidates...</p>
      ) : (
        <Board
          candidates={candidates}
          onAdvance={updateStage}
          onReject={(id) => updateStage(id, "Rejected")}
          onDelete={deleteCandidate}
        />
      )}
    </div>
  );
}
