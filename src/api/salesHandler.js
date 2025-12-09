import axiosInstance from "./axiosInstance";

export const getSales = async ({ id }) => {
  try {
    const response = await axiosInstance.get(`/api/sales/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `No sales data with a id of ${id} found!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getAllSales = async ({ page, size, search, filters }) => {
  try {
    const response = await axiosInstance.get(`/api/sales`, {
      params: {
        page,
        size: size ? size : null,
        search,
        status: filters?.status,
      },
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No sales data found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const completeSales = async (cart) => {
  try {
    const response = await axiosInstance.post(`/api/sales`, cart);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.message || `Something went wrong!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}

export const refundSales = async (id, refundData) => {
  try {
    const response = await axiosInstance.patch(`/api/sales/return/item/${id}`, refundData);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.message || `Something went wrong!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}