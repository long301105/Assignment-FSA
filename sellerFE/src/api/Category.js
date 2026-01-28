import api from "./axios"

const BASE_URL = "/v1/categories"

/* ================= GET ALL ================= */
export const getAllCategories = async () => {
  try {
    const res = await api.get(`${BASE_URL}`)
    return res.data
  } catch (err) {
    console.error('ErrorGetAll',err)
    throw err
  }
}

/* ================= GET ACTIVE ================= */
export const getActiveCategories = async () => {
  try {
    const res = await api.get(`${BASE_URL}/getactiveCate/active`)
    return res.data
  } catch (err) {
    console.error('ErrorGetActive',err)
    throw err
  }
}

/* ================= GET INACTIVE ================= */
export const getInactiveCategories = async () => {
  try {
    const res = await api.get(`${BASE_URL}/inactive`)
    return res.data
  } catch (err) {
    console.error('ErrorInactive',err)
    throw err
  }
}

/* ================= GET BY ID ================= */
export const getCategoryById = async (id) => {
  try {
    const res = await api.get(`${BASE_URL}/${id}`)
    return res.data
  } catch (err) {
    console.error('ErrorGetId',err)
    throw err
  }
}

/* ================= GET BY NAME ================= */
export const getCategoryByName = async (categoryName) => {
  try {
    const res = await api.get(`${BASE_URL}/name/${categoryName}`)
    return res.data
  } catch (err) {
    console.error('ErrorCateName',err)
    throw err
  }
}

/* ================= CHECK EXISTS ================= */
export const checkCategoryExists = async (name) => {
  try {
    const res = await api.get(`${BASE_URL}/exists`, { params: { name } })
    return res.data // true | false
  } catch (err) {
    console.error('ErrorCheck',err)
    throw err
  }
}

/* ================= CREATE CATEGORY ================= */
export const createCategory = async (categoryName ) => {
  try {
    const res = await api.post(`${BASE_URL}/create`, { categoryName });
    return res.data;
  } catch (err) {
    console.error('ErrorCreate', err);
    throw err;
  }
}



/* ================= UPDATE CATEGORY ================= */
export const updateCategory = async (id, categoryName) => {
  try {
    const res = await api.put(`${BASE_URL}/update/${id}`, { categoryName })
    return res.data
  } catch (err) {
    console.error('ErrorUpt',err)
    throw err
  }
}

/* ================= DELETE CATEGORY ================= */
export const deleteCategory = async (id) => {
  try {
    const res = await api.delete(`${BASE_URL}/delete/${id}`)
    return res.data
  } catch (err) {
    console.error('ErrorDellete',err)
    throw err
  }
}

/* ================= RESTORE CATEGORY ================= */
export const restoreCategory = async (id) => {
  try {
    const res = await api.patch(`${BASE_URL}/${id}/restore`)
    return res.data
  } catch (err) {
    console.error('ErrorRétore',err)
    throw err
  }
}
