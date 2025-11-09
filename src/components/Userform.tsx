import React, { useState } from "react";

interface UserFormProps {
  onCreate?: (data: { username: string; age: number; hobbies?: string }) => void;
  className?: string;
}

export default function UserForm({ onCreate, className }: UserFormProps) {
  const [username, setUsername] = useState("");
  const [age, setAge] = useState<number | "">("");
  const [hobbies, setHobbies] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !age) return alert("Enter username and age");
    onCreate?.({ username, age: Number(age), hobbies: hobbies });
    setUsername(""); setAge(""); setHobbies("");
  };

  return (
    <form onSubmit={submit} className={className} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" style={inputStyle} />
      <input value={age as any} onChange={(e) => setAge(e.target.value === "" ? "" : Number(e.target.value))} placeholder="Age" type="number" style={inputStyle} />
      <input value={hobbies} onChange={(e) => setHobbies(e.target.value)} placeholder="hobby1, hobby2" style={inputStyle} />
      <button type="submit" style={btnStyle}>Create</button>
    </form>
  );
}

const inputStyle: React.CSSProperties = { padding: 8, borderRadius: 8, border: "1px solid rgba(255,255,255,0.04)", background: "rgba(255,255,255,0.02)", color: "#e6eef8" };
const btnStyle: React.CSSProperties = { padding: 10, borderRadius: 8, border: "none", background: "linear-gradient(90deg,#0066ff,#9b5cff)", color: "#fff", fontWeight: 700 };