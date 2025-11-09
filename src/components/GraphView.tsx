// import React, { useCallback, useMemo } from "react";
// import ReactFlow, {
//   Background,
//   Controls,
//   MarkerType,
//   useNodesState,
//   useEdgesState,
//   Node,
// } from "reactflow";
// import "reactflow/dist/style.css";

// const nodeBase = 80;

// function scoreToSize(score: number) {
//   return Math.max(56, Math.min(180, nodeBase + score * 8));
// }

// interface GraphViewProps {
//   onNodeHover?: (node: { id?: string; name?: string; hobby?: string; connections?: any[] } | null) => void;
//   onNodeClick?: (node: { id?: string; name?: string; hobby?: string; connections?: any[] } | null) => void;
// }

// export default function GraphView({ onNodeHover, onNodeClick }: GraphViewProps) {
//   const users = useMemo(() => [
//     { id: "1", username: "Alice", age: 32, popularityScore: 9, hobbies: ["Photography"] },
//     { id: "2", username: "Bob", age: 28, popularityScore: 7, hobbies: ["Coding"] },
//     { id: "3", username: "Charlie", age: 24, popularityScore: 5, hobbies: ["Painting"] },
//     { id: "4", username: "Dana", age: 30, popularityScore: 8, hobbies: ["Gaming","Coding"] },
//     { id: "5", username: "Eve", age: 35, popularityScore: 6, hobbies: ["Reading"] },
//   ], []);

//   const relationships = useMemo(() => [
//     { source: "1", target: "2" },
//     { source: "1", target: "3" },
//     { source: "2", target: "4" },
//     { source: "3", target: "4" },
//     { source: "4", target: "5" },
//   ], []);

//   const initialNodes = useMemo(() => users.map(u => {
//     const size = scoreToSize(u.popularityScore);
//     const isHot = u.popularityScore >= 8;
//     const color = isHot ? "#9eff6b" : "#00bfff";
//     return {
//       id: u.id,
//       position: { x: 100 + Math.random() * 900, y: 60 + Math.random() * 380 },
//       data: { label: `${u.username} ${u.age}` },
//       style: {
//         width: size,
//         height: size,
//         background: color,
//         color: "#021018",
//         borderRadius: "50%",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         fontWeight: 700,
//         boxShadow: `0 0 ${Math.max(12, u.popularityScore*6)}px ${color}`,
//         border: "2px solid rgba(255,255,255,0.05)",
//         cursor: "pointer",
//       }
//     }
//   }), [users]);

//   const initialEdges = useMemo(() => relationships.map(r => ({
//     id: `${r.source}-${r.target}`,
//     source: r.source,
//     target: r.target,
//     animated: true,
//     markerEnd: { type: MarkerType.Arrow },
//     style: { stroke: "rgba(0,200,255,0.25)" }
//   })), [relationships]);

//   const [nodes, , onNodesChange] = useNodesState(initialNodes);
//   const [edges, , onEdgesChange] = useEdgesState(initialEdges);

//   const nodeToPayload = useCallback((nodeId?: string|null) => {
//     if (!nodeId) return null;
//     const user = users.find(u => u.id === nodeId);
//     if (!user) return null;
//     return {
//       id: user.id,
//       name: user.username,
//       hobby: user.hobbies?.[0] ?? "—",
//       connections: relationships.filter(r => r.source === user.id || r.target === user.id)
//     };
//   }, [users, relationships]);

//   const handleNodeMouseEnter = useCallback((_: any, node: Node) => {
//     onNodeHover?.(nodeToPayload(node.id));
//   }, [onNodeHover, nodeToPayload]);

//   const handleNodeMouseLeave = useCallback(() => {
//     onNodeHover?.(null);
//   }, [onNodeHover]);

//   const handleNodeClick = useCallback((_: any, node: Node) => {
//     onNodeClick?.(nodeToPayload(node.id));
//   }, [onNodeClick, nodeToPayload]);

//   const handlePaneClick = useCallback(() => {
//     onNodeClick?.(null);
//     onNodeHover?.(null);
//   }, [onNodeHover, onNodeClick]);

//   return (
//     <div style={{ height: "70vh", width: "100%" }}>
//       <ReactFlow
//         nodes={nodes}
//         edges={edges}
//         onNodesChange={onNodesChange}
//         onEdgesChange={onEdgesChange}
//         onNodeMouseEnter={handleNodeMouseEnter}
//         onNodeMouseLeave={handleNodeMouseLeave}
//         onNodeClick={handleNodeClick}
//         onPaneClick={handlePaneClick}
//         fitView
//       >
//         <Controls />
//         <Background gap={24} size={0.5} color="rgba(255,255,255,0.06)" />
//       </ReactFlow>
//     </div>
//   );
// }

import React, { useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  Node,
  useNodesState,
  useEdgesState
} from "reactflow";
import "reactflow/dist/style.css";

interface GraphViewProps {
  nodes: any[];        // reactflow nodes
  edges: any[];        // reactflow edges
  users: any[];        // users from app (for hobby display)
  onNodeHover?: (node: { id?: string; name?: string; hobby?: string; connections?: any[] } | null) => void;
  onNodeClick?: (node: { id?: string; name?: string; hobby?: string; connections?: any[] } | null) => void;
}

export default function GraphView({ nodes: initialNodes, edges: initialEdges, users, onNodeHover, onNodeClick }: GraphViewProps) {

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const nodeToPayload = useCallback((nodeId?: string|null) => {
    if (!nodeId) return null;
    const u = users.find((x:any) => x.id === nodeId);
    if (!u) return null;

    return {
      id: u.id,
      name: u.username,
      hobby: u.hobbies?.join(", ") || "-",
      connections: initialEdges.filter((r:any) => r.source === u.id || r.target === u.id)
    };
  }, [users, initialEdges]);

  const handleNodeMouseEnter = useCallback((_: any, node: Node) => {
    onNodeHover?.(nodeToPayload(node.id));
  }, [onNodeHover, nodeToPayload]);

  const handleNodeMouseLeave = useCallback(() => {
    onNodeHover?.(null);
  }, [onNodeHover]);

  const handleNodeClick = useCallback((_: any, node: Node) => {
    onNodeClick?.(nodeToPayload(node.id));
  }, [onNodeClick, nodeToPayload]);

  const handlePaneClick = useCallback(() => {
    onNodeClick?.(null);
    onNodeHover?.(null);
  }, [onNodeClick, onNodeHover]);

  return (
    <div style={{ height: "70vh", width: "100%" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeMouseEnter={handleNodeMouseEnter}
        onNodeMouseLeave={handleNodeMouseLeave}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        fitView
      >
        <Controls />
        <Background gap={24} size={0.5} color="rgba(255,255,255,0.06)" />
      </ReactFlow>
    </div>
  );
}

