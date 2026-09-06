const STAGES = ["Applied", "Interview", "Offer", "Hired"];

export default function Card({ candidate, onAdvance, onReject, onDelete }) {
  const nextStage = STAGES[STAGES.indexOf(candidate.stage) + 1];
  const initial = candidate.name.trim().charAt(0).toUpperCase();

  return (
    <div className="card">
      <div className="card-top">
        <div className="avatar">{initial}</div>
        <button className="remove" onClick={() => onDelete(candidate._id)}>×</button>
      </div>
      <strong>{candidate.name}</strong>
      <span>{candidate.role}</span>
      <span className="email">{candidate.email}</span>
      <div className="card-actions">
        {nextStage && (
          <button onClick={() => onAdvance(candidate._id, nextStage)}>
            Move to {nextStage}
          </button>
        )}
        {candidate.stage !== "Rejected" && (
          <button className="reject" onClick={() => onReject(candidate._id)}>
            Reject
          </button>
        )}
      </div>
    </div>
  );
}
