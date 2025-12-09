import axiosInstance from "./axiosInstance";

export const getSettings = async () => {
  try {
    const response = await axiosInstance.get(`/api/settings`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No data found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const changeSettings = async (settings) => {
  try {
    const response = await axiosInstance.put(`/api/settings`, settings);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `Something went wrong!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};