import axiosInstance from "./axiosInstance";

export const loginUser = async (values) => {
  try {
    const response = await axiosInstance.post("/api/logins", values);
    return response.data;
  } catch (error) {
    if (error.response) {
      // The server responded but with a non-2xx code (e.g. 401)
      throw new Error(error.response.data.error || "Invalid credentials");
    } else if (error.request) {
      // Request made but no response
      throw new Error("No response from server");
    } else {
      // Something else (e.g. bad axios setup)
      throw new Error("Error: " + error.message);
    }
  }
};