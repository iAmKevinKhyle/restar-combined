import axiosInstance from "./axiosInstance";

export const getUser = async (values) => {
  try {
    const response = await axiosInstance.get(`/api/users/${values.id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(
        error.response.data.error || `No user with an id of ${values.id} found!`
      );
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getAllUser = async ({ page, size, search, filters }) => {
  try {
    const response = await axiosInstance.get(`/api/users`, {
      params: {
        page,
        size: size ? size : null,
        search,
        role: filters?.role,
        status: filters?.status,
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);

    if (error.response) {
      throw new Error(error.response.data.error || `No user found!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const createUser = async (user) => {
  try {
    const response = await axiosInstance.post(`/api/users`, user);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `User creation failed!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getUsernameById = async (id) => {
  try {
    const response = await axiosInstance.get(`/api/users/${id}`);

    const username = response?.data?.username;

    return username ?? "---";
  } catch {
    return "---";
  }
};

export const updateUser = async (id, user) => {
//   {
//     "username": "J@ycel123Updated",
//     "password": "$2b$10$CuaDlciAG5861KbaabWOSuPuwQvhIACszF2TtoOb119BKlj/Plfqi",
//     "fullName": "JycelFlores Updated",
//     "status": "inactive",
//     "role": "Manager"
//   }

  try {
    const response = await axiosInstance.patch(`/api/users/${id}`, user);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `User creation failed!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const resetUserPassword = async (id) => {
  try {
    const response = await axiosInstance.patch(`/api/users/reset-password/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `User creation failed!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const updateUserPassword = async (id, password) => {
// {
//     "password": "Test123"
// }

  try {
    const response = await axiosInstance.patch(`/api/users/update-password/${id}`, password);
    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.error || `User creation failed!`);
    } else if (error.request) {
      throw new Error("No response from server");
    } else {
      throw new Error("Error: " + error.message);
    }
  }
};

export const getDefaultPassword = async () => {
  try {
    const response = await axiosInstance.get(`/api/settings`);

    const defaultPassword = response?.data?.data?.defaultPassword;

    return defaultPassword;
  } catch (error) {
    console.error(error.message);
  }
};