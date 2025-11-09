import React from "react";

interface Props {
  hobbies: string[];
  onSearch?: (q: string) => void;
}

export default function Sidebar({ hobbies, onSearch }: Props) {
  const handleDragStart = (e: React.DragEvent, hobby: string) => {
    e.dataTransfer.setData("text/plain", hobby);
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <aside className="sidebar-fixed" aria-label="Hobbies sidebar">
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <h3 style={{margin:0, color:'#9eea9e', fontWeight:700}}>Hobby Panel</h3>
        <div style={{opacity:0.6, fontSize:12}}>●</div>
      </div>

      <input
        placeholder="Search hobbies..."
        onChange={(e) => onSearch?.(e.target.value)}
        style={{
          width: "100%",
          padding: "8px 10px",
          borderRadius: 8,
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.03)",
          color: "#e6eef8",
          marginTop: 12,
        }}
      />

      <ul className="hobby-list" style={{marginTop:10}}>
        {hobbies.map((h) => (
          <li
            key={h}
            draggable
            onDragStart={(e) => handleDragStart(e, h)}
            className="hobby-item"
          >
            {h}
          </li>
        ))}
      </ul>

      <div style={{marginTop:'auto', fontSize:12, color:'#9ca3af', paddingTop:12, borderTop:'1px solid rgba(255,255,255,0.02)'}}>
      </div>
    </aside>
  );
}
