import axios from "axios";

const BASE_URL = "https://cybernauts-yca8.onrender.com";

axios.interceptors.request.use((config)=>{
  const key = localStorage.getItem("apiKey");
  if(key){
    config.headers["x-api-key"] = key;
  }
  return config;
});

export const getAllUsers = () => axios.get(`${BASE_URL}/api/users`);
export const getGraph = () => axios.get(`${BASE_URL}/api/graph`);
export const createUser = (data: any) => axios.post(`${BASE_URL}/api/users`, data);
export const updateUser = (id: String, data: any) => axios.put(`${BASE_URL}/api/users/${id}`,data);
export const deleteUser = (id: String) => axios.delete(`${BASE_URL}/api/users/${id}`);
export const linkUser = (id: String, friendId: String) => axios.post(`${BASE_URL}/api/users/${id}/link`, { friendId });
export const unlinkUser = (id: String, friendId: String) => axios.delete(`${BASE_URL}/api/users/${id}/unlink`,{ data: { friendId } });