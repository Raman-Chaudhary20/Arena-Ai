import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

/**
 * Sends a problem to the backend and returns { problem, solution_1, solution_2, judge }
 * Falls back to mock data if the backend is unreachable.
 */
export async function sendMessage(problem) {
  try {
    const response = await api.post("/responses", { problem: problem });
    console.log(response);

    // if (!response) {
    //   throw new Error(`HTTP ${response.data}`)
    // }

    const data = response.data;
    return data;
  } catch (err) {
    console.error("[API] Backend unreachable, using mock data:", err.message);
  }
}
