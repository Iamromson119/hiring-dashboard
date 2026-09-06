import Card from "./Card.jsx";

const COLUMNS = ["Applied", "Interview", "Offer", "Hired", "Rejected"];

export default function Board({ candidates, onAdvance, onReject, onDelete }) {
  return (
    <div className="board">
      {COLUMNS.map((stage) => {
        const stageCandidates = candidates.filter((c) => c.stage === stage);
        return (
          <div className="column" key={stage}>
            <h2>{stage} <span className="count">{stageCandidates.length}</span></h2>
            {stageCandidates.map((c) => (
              <Card
                key={c._id}
                candidate={c}
                onAdvance={onAdvance}
                onReject={onReject}
                onDelete={onDelete}
              />
            ))}
            {stageCandidates.length === 0 && <p className="empty">No candidates</p>}
          </div>
        );
      })}
    </div>
  );
}
