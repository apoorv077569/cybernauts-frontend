// import React, { useState } from "react";
// import Sidebar from "./components/Sidebar";
// import GraphView from "./components/GraphView";
// import UserForm from "./components/Userform";
// import Loader from "./components/Loader";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import "./styles/global.css";
// import {
//   createUser,
//   updateUser as apiUpdateUser,
//   deleteUser as apiDeleteUser,
//   linkUser
// } from "./api/userAPI";

// export type User = {
//   id: string;
//   username: string;
//   age: number;
//   popularityScore: number;
//   hobbies?: string[];
// };

// export type Relationship = { source: string; target: string };

// export default function App() {
//   // initial demo data
//   const [users, setUsers] = useState<User[]>([]);
//   const [relationships, setRelationships] = useState<Relationship[]>([]);
//   const [selectedNode, setSelectedNode] = useState<null | { id?: string; name?: string; hobby?: string; connections?: any[] }>(null);

//   // helpers
//   const genId = () => String(Date.now() + Math.floor(Math.random() * 1000));

//   // create user
//   const addUser = (payload: { username: string; age: number; hobbies?: string[] }) => {
//     // const u: User = {
//     //   id: genId(),
//     //   username: payload.username,
//     //   age: payload.age,
//     //   popularityScore: 5,
//     //   hobbies: payload.hobbies ?? [],
//     try {
//       const res = await createUser(payload);
//       const u = res.data;
//       setUsers((s) => [...s, u]);
//       toast.success(`User ${u.username} added`);
//     } catch (err: any) {
//       console.log(err);
//       toast.error(err.response?.data?.message || "Failed to create user");
//     }
//   };

// };

// // update user by id (partial)
// const updateUser = (id: string, patch: Partial<User>) => {
//   try {
//     const res = await apiUpdateUser(id, patch);
//     const updated = res.data;
//     setUsers((s) => s.map((u) => (u.id === id ? updated : u)));
//     toast.success("User updated");
//   } catch (err: any) {
//     console.log(err);
//     toast.error(err.message?.data?.message || "Failed to update user");
//   }

// };

// // delete user (and related relationships)
// const deleteUser = (id: string) => {
//   // const user = users.find((u: { id: string; }) => u.id === id);
//   // if (!user) return toast.error("User not found");
//   // setUsers((s: any[]) => s.filter((u: { id: string; }) => u.id !== id));
//   // setRelationships((r: any[]) => r.filter((x: { source: string; target: string; }) => x.source !== id && x.target !== id));
//   // toast.success(`Deleted ${user.username}`);
//   // setSelectedNode(null);
//   try {
//     await apiDeleteUser(id);

//     setUsers((s) => s.filter((u) => u.id !== id));
//     setRelationships((r) => r.filter((x: { source: string; target: string; }) => x.source !== id && x.target !== id));

//     toast.success("User deleted");
//     setSelectedNode(null);
//   } catch (err: any) {
//     const msg = err.response?.data?.message;

//     if (msg === "Failed to delete please unlink with friends") {
//       toast.error("❗ First unlink all friends of this user then delete.");
//     } else {
//       toast.error(msg || "Delete failed");
//     }
//   }
// };

// // relationships: add (if not exists)
// // const addRelationship = (source: string, target: string) => {
// //   if (source === target) return toast.error("Cannot link a user to themselves");
// //   const exists = relationships.some((r: { source: string; target: string; }) => r.source === source && r.target === target);
// //   if (exists) return toast.error("Relationship already exists");
// //   setRelationships((r: any) => [...r, { source, target }]);
// //   toast.success("Relationship created");
// // };

// const addRelationship = async (source: string, target: string) => {
//   if (source === target) return toast.error("Cannot link a user to themselves");

//   const exists = relationships.some((r: { source: string; target: string; }) => r.source === source && r.target === target);
//   if (exists) return toast.error("Relationship already exists");

//   try {
//     await linkUser(source, target);
//     setRelationships(r => [...r, { source, target }]);
//     toast.success("Relationship created via API");
//   } catch (err: any) {
//     toast.error(err.response?.data?.message || "Failed to create relationship");
//   }
// };



// // remove relationship
// const removeRelationship = (source: string, target: string) => {
//   const exists = relationships.some((r: { source: string; target: string; }) => r.source === source && r.target === target);
//   if (!exists) return toast.error("Relationship doesn't exist");
//   setRelationships((r: any[]) => r.filter((x: { source: string; target: string; }) => !(x.source === source && x.target === target)));
//   toast.success("Relationship removed");
// };

// return (
//   <div className="app-shell">
//     <Sidebar hobbies={["coding", "painting", "reading", "photography", "gaming"]} />

//     <main className="main-area">
//       <header className="top-bar">
//         <div className="title">Hobby Panel</div>
//       </header>

//       <div className="canvas-row">
//         <section className="graph-panel">
//           <GraphView
//             users={users}
//             relationships={relationships}
//             onNodeHover={setSelectedNode}
//             onNodeClick={setSelectedNode}
//           />

//           {selectedNode && (
//             <div className="info-card">
//               <h4>{selectedNode.name}</h4>
//               <div className="muted">Hobby: <span className="accent">{selectedNode.hobby}</span></div>
//               <div className="muted">Connections: {selectedNode.connections?.length ?? 0}</div>
//             </div>
//           )}
//         </section>

//         <aside className="right-panel">
//           <div className="panel-title">User Management</div>
//           <div className="panel-body">
//             {/* Create user (UserForm will call addUser) */}
//             <UserForm onCreate={(data) => addUser(data)} />

//             {/* Update / Delete selected user */}
//             <div style={{ marginTop: 8 }}>
//               <strong style={{ display: "block", marginBottom: 6 }}>Selected user</strong>
//               <div style={{ display: "flex", gap: 8 }}>
//                 <select
//                   value={selectedNode?.id ?? ""}
//                   onChange={(e) => {
//                     const id = e.target.value;
//                     if (!id) return setSelectedNode(null);
//                     const u = users.find((x) => x.id === id);
//                     setSelectedNode(u ? { id: u.id, name: u.username, hobby: u.hobbies?.[0], connections: relationships.filter(r => r.source === u.id || r.target === u.id) } : null);
//                   }}
//                   style={{ flex: 1, padding: 8 }}
//                 >
//                   <option value="">-- pick user --</option>
//                   {users.map((u) => <option key={u.id} value={u.id}>{u.username}</option>)}
//                 </select>

//                 <button
//                   onClick={() => {
//                     if (!selectedNode?.id) return toast.error("Select a user first");
//                     deleteUser(selectedNode.id);
//                   }}
//                   style={{ padding: "8px 10px", background: "#ff5c5c", borderRadius: 8, color: "#fff", border: "none" }}
//                 >
//                   Delete
//                 </button>
//               </div>

//               {/* quick update: change username / popularity */}
//               <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
//                 <input id="updName" placeholder="New name" style={{ flex: 1, padding: 8 }} />
//                 <button onClick={() => {
//                   const id = selectedNode?.id;
//                   if (!id) return toast.error("Select a user");
//                   const input = document.getElementById("updName") as HTMLInputElement;
//                   const v = input?.value?.trim();
//                   if (!v) return toast.error("Enter a name");
//                   updateUser(id, { username: v });
//                   input.value = "";
//                 }} style={{ padding: "8px 10px", background: "#10b981", color: "#fff", border: "none", borderRadius: 8 }}>Update</button>
//               </div>
//             </div>

//             {/* Relationships: create/remove */}
//             <div style={{ marginTop: 12 }}>
//               <strong style={{ display: "block", marginBottom: 6 }}>Manage relationships</strong>
//               <div style={{ display: "flex", gap: 8 }}>
//                 <select id="relSrc" style={{ flex: 1, padding: 8 }}>
//                   <option value="">source</option>
//                   {users.map(u => <option key={u.id} value={u.id}>{u.username}</option>)}
//                 </select>
//                 <select id="relTgt" style={{ flex: 1, padding: 8 }}>
//                   <option value="">target</option>
//                   {users.map(u => <option key={u.id} value={u.id}>{u.username}</option>)}
//                 </select>
//               </div>
//               <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
//                 <button onClick={() => {
//                   const src = (document.getElementById("relSrc") as HTMLSelectElement).value;
//                   const tgt = (document.getElementById("relTgt") as HTMLSelectElement).value;
//                   if (!src || !tgt) return toast.error("Pick both users");
//                   addRelationship(src, tgt);
//                 }} style={{ flex: 1, padding: 8, background: "#3b82f6", color: "#fff", borderRadius: 8, border: "none" }}>Add</button>

//                 <button onClick={() => {
//                   const src = (document.getElementById("relSrc") as HTMLSelectElement).value;
//                   const tgt = (document.getElementById("relTgt") as HTMLSelectElement).value;
//                   if (!src || !tgt) return toast.error("Pick both users");
//                   removeRelationship(src, tgt);
//                 }} style={{ flex: 1, padding: 8, background: "#ef4444", color: "#fff", borderRadius: 8, border: "none" }}>Remove</button>
//               </div>
//             </div>
//           </div>
//         </aside>
//       </div>
//     </main>

//     <ToastContainer position="top-right" theme="dark" />
//     <Loader />
//   </div>
// );
// }
// function setUsers(arg0: (s: any[]) => any[]) {
//   throw new Error("Function not implemented.");
// }

// function setRelationships(arg0: (r: any) => any) {
//   throw new Error("Function not implemented.");
// }

// function setSelectedNode(arg0: null) {
//   throw new Error("Function not implemented.");
// }

import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import GraphView from "./components/GraphView";
import UserForm from "./components/Userform";
import Loader from "./components/Loader";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./styles/global.css";
import {
  createUser,
  updateUser as apiUpdateUser,
  deleteUser as apiDeleteUser,
  linkUser,
  unlinkUser,
  getGraph,
  getAllUsers
} from "./api/userAPI";

export type User = {
  id: string;
  username: string;
  age: number;
  popularityScore: number;
  hobbies?: string[];
};

export type Relationship = { source: string; target: string };

export default function App() {

  // PRODUCTION now -> empty initial
  const [users, setUsers] = useState<User[]>([]);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);


  const [selectedNode, setSelectedNode] = useState<
    null | { id?: string; name?: string; hobby?: string; connections?: any[] }
  >(null);




  // const loadGraph = async () => {
  //   try {
  //     const res = await getGraph();
  //     const { nodes, edges } = res.data;

  //     const usersParsed = nodes.map((n: any, i: number) => ({
  //       id: n.id,
  //       username: n.data.label,
  //       age: n.data.age,
  //       popularityScore: n.data.popularityScore,
  //       hobbies: [],
  //       position: {
  //         x: 200 * (i + 1),
  //         y: 100 * (i % 3)
  //       }
  //     }));

  //     const relParsed = edges.map((e: any) => ({
  //       source: e.source,
  //       target: e.target
  //     }));

  //     setUsers(usersParsed);
  //     setRelationships(relParsed);

  //   } catch (err) {
  //     toast.error("Failed to load graph");
  //   }
  // };

  const loadGraph = async () => {
    try {
      const res = await getGraph();
      const { nodes, edges } = res.data;

      const usersParsed = nodes.map((n: any, i: number) => ({
        id: n.id,
        username: n.data.label,
        age: n.data.age,
        popularityScore: n.data.popularityScore,
        hobbies: [],
        position: {
          x: 200 * (i + 1),
          y: 100 * (i % 3)
        }
      }));

      const relParsed = edges.map((e: any) => ({
        source: e.source,
        target: e.target
      }));

      setUsers(usersParsed);
      setRelationships(relParsed);

    } catch (err) {
      toast.error("Failed to load graph");
    }
  };



  useEffect(() => {
    loadGraph();
  }, []);



  // create user
  const addUser = async (payload: { username: string; age: number; hobbies?: string }) => {
    try {
      const res = await createUser(payload);

      const apiKey = res.data.apiKey;
      const u = res.data.newUser;      // <<<<<< FIX HERE

      if (apiKey) localStorage.setItem("apiKey", apiKey);

      setUsers(s => [...s, {
        id: u._id,
        username: u.username,
        age: u.age,
        popularityScore: u.popularityScore,
        hobbies: u.hobbies
      }]);

      await loadGraph()
      toast.success(`User ${u.username} added`);

    } catch (err: any) {
      console.log(err);
      toast.error(err.response?.data?.message || "Failed to create user");
    }
  };



  // update user by id (partial)
  const updateUser = async (id: string, patch: Partial<User>) => {
    try {
      const res = await apiUpdateUser(id, patch);
      const updated = res.data;
      setUsers((s) => s.map((u) => (u.id === id ? updated : u)));
      toast.success("User updated");
    } catch (err: any) {
      console.log(err);
      toast.error(err.response?.data?.message || "Failed to update user");
    }
  };

  // delete user
  const deleteUser = async (id: string) => {
    try {
      await apiDeleteUser(id);

      setUsers((s) => s.filter((u) => u.id !== id));
      setRelationships((r) => r.filter((x) => x.source !== id && x.target !== id));

      toast.success("User deleted");
      setSelectedNode(null);
    } catch (err: any) {
      const msg = err.response?.data?.message;

      if (msg === "Failed to delete please unlink with friends") {
        toast.error("❗ First unlink all friends of this user then delete.");
      } else {
        toast.error(msg || "Delete failed");
      }
    }
  };

  // add relationship
  const addRelationship = async (source: string, target: string) => {
    if (source === target) return toast.error("Cannot link a user to themselves");

    const exists = relationships.some((r) => r.source === source && r.target === target);
    if (exists) return toast.error("Relationship already exists");

    try {
      await linkUser(source, target);
      setRelationships((r) => [...r, { source, target }]);
      toast.success("Relationship created via API");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to create relationship");
    }
  };

  // remove relationship (this still local for now)
  const removeRelationship = async (source: string, target: string) => {
    const exists = relationships.some(r => r.source === source && r.target === target);
    if (!exists) return toast.error("Relationship doesn't exist");

    try {
      await unlinkUser(source, target);

      setRelationships(r => r.filter(x => !(x.source === source && x.target === target)));
      toast.success("Relationship removed via API");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to remove relationship");
    }
  };


  return (
    <div className="app-shell">
      <Sidebar hobbies={["coding", "painting", "reading", "photography", "gaming"]} />

      <main className="main-area">
        <header className="top-bar">
          <div className="title">Hobby Panel</div>
        </header>

        <div className="canvas-row">
          <section className="graph-panel">
            <GraphView
              nodes={nodes}
              edges={edges}
              users={users}         // << YOU MUST PASS USERS
              onNodeHover={setSelectedNode}
              onNodeClick={setSelectedNode}
            />




            {selectedNode && (
              <div className="info-card">
                <h4>{selectedNode.name}</h4>
                <div className="muted">
                  Hobby: <span className="accent">{selectedNode.hobby}</span>
                </div>
                <div className="muted">
                  Connections: {selectedNode.connections?.length ?? 0}
                </div>
              </div>
            )}
          </section>

          <aside className="right-panel">
            <div className="panel-title">User Management</div>
            <div className="panel-body">
              {/* Create user (UserForm will call addUser) */}
              <UserForm onCreate={(data) => addUser(data)} />

              {/* Update / Delete selected user */}
              <div style={{ marginTop: 8 }}>
                <strong style={{ display: "block", marginBottom: 6 }}>Selected user</strong>
                <div style={{ display: "flex", gap: 8 }}>
                  <select
                    value={selectedNode?.id ?? "__all__"}
                    onChange={(e) => {
                      const id = e.target.value;

                      if (id === "__all__") {
                        setSelectedNode(null);

                        // load ALL users from backend and show graph again
                        (async () => {
                          try {
                            const res = await getAllUsers();
                            const usersFromDB = res.data;

                            // convert users -> nodes (Graph Format)
                            setNodes(usersFromDB.map((u: any, i: number) => ({
                              id: u._id,
                              data: { label: u.username, age: u.age, popularityScore: u.popularityScore },
                              position: { x: 200 * (i + 1), y: 100 * (i % 3) },
                              type: u.popularityScore > 5 ? "highScore" : "lowScore"
                            })));

                            setEdges([]); // no friendships here (only users)

                            // also update local panel lists
                            setUsers(usersFromDB.map((u: any) => ({
                              id: u._id,
                              username: u.username,
                              age: u.age,
                              popularityScore: u.popularityScore,
                              hobbies: u.hobbies || []
                            })));

                            toast.success("All users loaded");

                          } catch (err) {
                            toast.error("Failed to load all users");
                          }
                        })();

                        return;
                      }


                      const u = users.find((x) => x.id === id);
                      setSelectedNode(
                        u
                          ? {
                            id: u.id,
                            name: u.username,
                            hobby: u.hobbies?.[0],
                            connections: relationships.filter(
                              (r) => r.source === u.id || r.target === u.id
                            ),
                          }
                          : null
                      );
                    }}
                    style={{ flex: 1, padding: 8 }}
                  >
                    <option value="__all__">ALL USERS</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.username}
                      </option>
                    ))}
                  </select>


                  <button
                    onClick={() => {
                      if (!selectedNode?.id) return toast.error("Select a user first");
                      deleteUser(selectedNode.id);
                    }}
                    style={{
                      padding: "8px 10px",
                      background: "#ff5c5c",
                      borderRadius: 8,
                      color: "#fff",
                      border: "none",
                    }}
                  >
                    Delete
                  </button>
                </div>

                {/* quick update: change username / popularity */}
                <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                  <input id="updName" placeholder="New name" style={{ flex: 1, padding: 8 }} />
                  <button
                    onClick={() => {
                      const id = selectedNode?.id;
                      if (!id) return toast.error("Select a user");
                      const input = document.getElementById("updName") as HTMLInputElement;
                      const v = input?.value?.trim();
                      if (!v) return toast.error("Enter a name");
                      updateUser(id, { username: v });
                      input.value = "";
                    }}
                    style={{
                      padding: "8px 10px",
                      background: "#10b981",
                      color: "#fff",
                      border: "none",
                      borderRadius: 8,
                    }}
                  >
                    Update
                  </button>
                </div>
              </div>

              {/* Relationships: create/remove */}
              <div style={{ marginTop: 12 }}>
                <strong style={{ display: "block", marginBottom: 6 }}>
                  Manage relationships
                </strong>
                <div style={{ display: "flex", gap: 8 }}>
                  <select id="relSrc" style={{ flex: 1, padding: 8 }}>
                    <option value="">source</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.username}
                      </option>
                    ))}
                  </select>
                  <select id="relTgt" style={{ flex: 1, padding: 8 }}>
                    <option value="">target</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.username}
                      </option>
                    ))}
                  </select>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <button
                    onClick={() => {
                      const src = (document.getElementById("relSrc") as HTMLSelectElement).value;
                      const tgt = (document.getElementById("relTgt") as HTMLSelectElement).value;
                      if (!src || !tgt) return toast.error("Pick both users");
                      addRelationship(src, tgt);
                    }}
                    style={{
                      flex: 1,
                      padding: 8,
                      background: "#3b82f6",
                      color: "#fff",
                      borderRadius: 8,
                      border: "none",
                    }}
                  >
                    Add
                  </button>

                  <button
                    onClick={() => {
                      const src = (document.getElementById("relSrc") as HTMLSelectElement).value;
                      const tgt = (document.getElementById("relTgt") as HTMLSelectElement).value;
                      if (!src || !tgt) return toast.error("Pick both users");
                      removeRelationship(src, tgt);
                    }}
                    style={{
                      flex: 1,
                      padding: 8,
                      background: "#ef4444",
                      color: "#fff",
                      borderRadius: 8,
                      border: "none",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <ToastContainer position="top-right" theme="dark" />
      <Loader />
    </div>
  );
}

