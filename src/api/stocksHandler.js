import axiosInstance from "./axiosInstance";

export const getStock = async ({ id }) => {
  try {
    const response = await axiosInstance.get(`/api/stockIns/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `No stocks with an id of ${id} found!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getAllStocks = async ({ page = 1, size = 6, search, filters }) => {
  try {
    const response = await axiosInstance.get(`/api/stockIns`, {
      params: {
        page,
        size: size ? size : null,
        search,
        status: filters.status?.toLowerCase(),
        startDate: filters?.startDate || null,
        endDate: filters?.endDate || null,
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
    
    if (error.response) {
      throw new Error(error.response.data.error || `No stocks found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const addStock = async (stock) => {
  try {
    const response = await axiosInstance.post(`/api/stockIns`, stock);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `Stocks adding failed!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}

export const updateStock = async (id, stock) => {
  try {
    const response = await axiosInstance.patch(`/api/stockIns/${id}`, stock);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `Stocks patching failed!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}

export const getAllInventory = async () => {
  try {
    const response = await axiosInstance.get(`/api/inventory/report`);

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No stocks found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getStocksInventory = async ({ id }) => {
  try {
    const response = await axiosInstance.get(`/api/inventory/report/${id}`);

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No stocks found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getStockBatchesByStatus = async ({ id, status }) => {
  try {
    const response = await axiosInstance.get(`/api/inventory/stock-batches/${id}`, {
      params: {
        status
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No stocks batches found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const pullOutStockBatches = async ({ id}) => {
  try {
    const response = await axiosInstance.patch(`/api/productStocks/pull-out/${id}`);

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No product stocks batches found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const markStockAsDelivered = async (id, stock) => {
  try {
    const response = await axiosInstance.patch(`/api/stockIns/transit-delivered/${id}`, stock);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.message || `Stocks patching failed!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}