import axiosInstance from "./axiosInstance";

export const getDashboardStats = async () => {
  try {
    const res = await axiosInstance.get("/api/charts/dashboard");
    return res.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No dashboard stats found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getTodaySalesSummary = async (date) => {
  try {
    const res = await axiosInstance.get("/api/sales/summary/today", {
      params: { date: date ? date.toISOString() : null },
    });
    return res;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No sales stats found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getRangeSalesSummary = async ({ from, to }) => {
  try {
    const res = await axiosInstance.get("/api/sales/summary/range", {
      params: { startDate: from.toISOString(), endDate: to.toISOString() },
    });
    return res;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No sales stats found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getMostSoldProducts = async (limit = 5) => {
  try {
    const res = await axiosInstance.get("/api/charts/most-sold-7d", {
      params: {
        limit
      }
    });

    return res.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No sales stats found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getLeastSoldProducts = async (limit = 5) => {
  try {
    const res = await axiosInstance.get("/api/charts/least-sold-7d", {
      params: {
        limit
      }
    });

    return res.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No sales stats found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getTopCashierByTransaction = async ({ limit = 5 }) => {
  try {
    const res = await axiosInstance.get("/api/charts/top-cashiers", {
      params: {
        limit
      }
    });

    return res.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No sales stats found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}