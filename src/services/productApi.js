import api from "./api.js";

export const getProductsApi = async (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.category) params.append("category", filters.category);
  if (filters.search) params.append("search", filters.search);
  if (filters.brand) params.append("brand", filters.brand);
  if (filters.minPrice) params.append("minPrice", filters.minPrice);
  if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);

  const { data } = await api.get(`/products?${params.toString()}`);
  return data;
};

export const getCategoriesApi = async () => {
  const { data } = await api.get("/categories");
  return data;
};

export const createProductApi = async (product) => {
  const { data } = await api.post("/products", product);
  return data;
};

export const deleteProductApi = async (productId) => {
  const { data } = await api.delete(`/products/${productId}`);
  return data;
};

export const uploadImageApi = async (file) => {
  const formData = new FormData();
  formData.append("image", file);
  const { data } = await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return data;
};