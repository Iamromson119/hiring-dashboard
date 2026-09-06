import { useState } from "react";

export default function AddForm({ onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !role.trim()) return;
    onAdd({ name: name.trim(), email: email.trim(), role: role.trim() });
    setName("");
    setEmail("");
    setRole("");
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        placeholder="Candidate name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <button type="submit">Add Candidate</button>
    </form>
  );
}
