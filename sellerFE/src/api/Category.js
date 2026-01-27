import api from "./axios"

const BASE_URL = "/v1/categories"

/* ================= GET ALL ================= */
export const getAllCategories = async () => {
  try {
    const res = await api.get(`${BASE_URL}`)
    console.log("getAllCategories success", res.data)
    return res.data
  } catch (err) {
    console.error("getAllCategories error", err)
    throw err
  }
}

/* ================= GET ACTIVE ================= */
export const getActiveCategories = async () => {
  try {
    const res = await api.get(`${BASE_URL}/active`)
    console.log("getActiveCategories success", res.data)
    return res.data
  } catch (err) {
    console.error("getActiveCategories error", err)
    throw err
  }
}

/* ================= GET INACTIVE ================= */
export const getInactiveCategories = async () => {
  try {
    const res = await api.get(`${BASE_URL}/inactive`)
    console.log("getInactiveCategories success", res.data)
    return res.data
  } catch (err) {
    console.error("getInactiveCategories error", err)
    throw err
  }
}

/* ================= GET BY ID ================= */
export const getCategoryById = async (id) => {
  try {
    const res = await api.get(`${BASE_URL}/${id}`)
    return res.data
  } catch (err) {
    throw err
  }
}

/* ================= GET BY NAME ================= */
export const getCategoryByName = async (categoryName) => {
  try {
    const res = await api.get(`${BASE_URL}/name/${categoryName}`)
    return res.data
  } catch (err) {
    throw err
  }
}

/* ================= CHECK EXISTS ================= */
export const checkCategoryExists = async (name) => {
  try {
    const res = await api.get(`${BASE_URL}/exists`, {
      params: { name },
    })
    return res.data // true | false
  } catch (err) {
    throw err
  }
}

/* ================= CREATE CATEGORY ================= */
export const createCategory = async (categoryName) => {
  try {
    const res = await api.post(BASE_URL, {
      categoryName,
    })
    console.log("createCategory success", res.data)
    return res.data
  } catch (err) {
    console.error("createCategory error", err)
    throw err
  }
}

/* ================= UPDATE CATEGORY ================= */
export const updateCategory = async (id, categoryName) => {
  try {
    const res = await api.put(`${BASE_URL}/${id}`, {
      categoryName,
    })
    console.log("updateCategory success", res.data)
    return res.data
  } catch (err) {
    console.error("updateCategory error", err)
    throw err
  }
}

/* ================= DELETE CATEGORY ================= */
export const deleteCategory = async (id) => {
  try {
    const res = await api.delete(`${BASE_URL}/${id}`)
    console.log("deleteCategory success", res.data)
    return res.data
  } catch (err) {
    console.error("deleteCategory error", err)
    throw err
  }
}

/* ================= RESTORE CATEGORY ================= */
export const restoreCategory = async (id) => {
  try {
    const res = await api.patch(`${BASE_URL}/${id}/restore`)
    console.log("restoreCategory success", res.data)
    return res.data
  } catch (err) {
    console.error("restoreCategory error", err)
    throw err
  }
}
