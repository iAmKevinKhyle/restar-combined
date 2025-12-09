import axiosInstance from "./axiosInstance";

export const getProduct = async ({ id }) => {
  try {
    const response = await axiosInstance.get(`/api/products/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `No product with an id of ${id} found!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getAllProduct = async ({ page = 1, size = 6, search, filters }) => {
  try {
    const response = await axiosInstance.get(`/api/products`, {
      params: {
        page,
        size: size ? size : null,
        search,
        category: filters.category,
        status: filters.status,
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
    
    if (error.response) {
      throw new Error(error.response.data.error || `No products found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getAllProducts_Dropdown = async () => {
  try {
    const response = await axiosInstance.get(`/api/products/dropdown`);

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `No products found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const addNewProduct = async (product) => {
  try {
    const response = await axiosInstance.post(`/api/products/`, product);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `Product adding failed!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}

export const updateProduct = async (id, product) => {
  try {
    const response = await axiosInstance.patch(`/api/products/${id}`, product);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `Product updating failed!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}

export const updateCostPrice = async (id, newPrice) => {
  try {
    const response = await axiosInstance.patch(`/api/products/cost/${id}`, newPrice);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `Cost Price update failed!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}

export const updateSellingPrice = async (id, newPrice) => {
  try {
    const response = await axiosInstance.patch(`/api/products/price/${id}`, newPrice);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `Selling Price update failed!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
}