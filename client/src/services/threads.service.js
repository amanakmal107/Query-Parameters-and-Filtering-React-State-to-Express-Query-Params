import apiClient from "./apiClient";

export async function getThreads(filters) {
  const response = await apiClient.get("/api/threads", { params: filters });
  return response.data;
}

export async function createThread(data) {
  const response = await apiClient.post("/api/threads", data);
  return response.data;
}
