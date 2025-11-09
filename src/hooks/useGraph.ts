import { useEffect, useState } from "react";
import { getGraph } from "../api/userAPI";
import { User, Relationship } from "../types/User";

export function useGraph() {
  const [users, setUsers] = useState<User[]>([]);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const res = await getGraph();
        setUsers(res.data.users);
        setRelationships(res.data.relationships);
      } catch (err) {
        console.error("Failed to load graph:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return { users, relationships, loading };
}
