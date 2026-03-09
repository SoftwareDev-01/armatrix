import axios from "axios";

const API = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
});

export const getTeam = () => API.get("/team");

export const createMember = (data: any) => API.post("/team", data);

export const updateMember = (id: number, data: any) => API.put(`/team/${id}`, data);

export const deleteMember = (id: number) => API.delete(`/team/${id}`);
