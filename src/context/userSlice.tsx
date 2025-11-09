import React, { createContext, useContext, useEffect, useState } from "react";
import { User, Relationship } from "../types/User";
import * as api from "../api/userAPI";

interface State {
  users: User[];
  relationships: Relationship[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  addUser: (u: Partial<User>) => Promise<void>;
  editUser: (id: string, data: Partial<User>) => Promise<void>;
  removeUser: (id: string) => Promise<void>;
  link: (id: string, friendId: string) => Promise<void>;
  unlink: (id: string, friendId: string) => Promise<void>;
}

const UserContext = createContext<State>({} as State);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [relationships, setRelationships] = useState<Relationship[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true);
    try {
      const res = await api.getGraph();
      const { users: u, relationships: r } = res.data;
      setUsers(u);
      setRelationships(r);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const addUser = async (user: Partial<User>) => {
    await api.createUser(user);
    await refresh();
  };

  const editUser = async (id: string, data: Partial<User>) => {
    await api.updateUser(id, data);
    await refresh();
  };

  const removeUser = async (id: string) => {
    await api.deleteUser(id);
    await refresh();
  };

  const link = async (id: string, friendId: string) => {
    await api.linkUser(id, friendId);
    await refresh();
  };

  const unlink = async (id: string, friendId: string) => {
    await api.unlinkUser(id, friendId);
    await refresh();
  };

  return (
    <UserContext.Provider
      value={{ users, relationships, loading, error, refresh, addUser, editUser, removeUser, link, unlink }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);
