import api from "./axios"
const BASE_URL = '/v1/products';
/* ================= GET ALL ================= */
export const getAllProducts = async () => {
  try {
    const res = await api.get(BASE_URL)
    console.log("getAllProducts success", res.data)
    return res.data
  } catch (err) {
    console.error("getAllProducts error", err)
    throw err
  }
}

/* ================= GET BY ID ================= */
export const getProductById = async (id) => {
  try {
    const res = await api.get(`${BASE_URL}/${id}`)
    return res.data
  } catch (err) {
    //ko cần console cái này ra tại hong cần thiết
    throw err
  }
}

/* ================= CREATE PRODUCT ================= */
export const createProduct = async (data) => {
  const formData = new FormData()

  formData.append("productName", data.productName)   
  formData.append("stockQuantity", data.stockQuantity)
  formData.append("price", data.price)
  formData.append("categoryId", data.categoryId)

  if (data.description) {
    formData.append("description", data.description)
  }

  if (data.image) {
    formData.append("image", data.image) 
  }

  return api.post(`${BASE_URL}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })
}



/* ================= UPDATE PRODUCT ================= */
export const updateProduct = async (id, data) => {
  const formData = new FormData()

  formData.append("productName", data.productName)
  formData.append("stockQuantity", data.stockQuantity)
  formData.append("price", data.price)
  formData.append("description", data.description || "")
  formData.append("categoryId", data.categoryId)

  if (data.image) {
    formData.append("image", data.image)
  }

  const res = await api.put(`${BASE_URL}/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })

  return res.data
}


/* ================= DELETE PRODUCT ================= */
export const deleteProduct = async (id) => {
  try {
    const res = await api.delete(`${BASE_URL}/${id}`)
    console.log("deleteProduct success", res.data)
    return res.data
  } catch (err) {
    console.error("deleteProduct error", err)
    throw err
  }
}

/* ================= SEARCH PRODUCT ================= */
export const searchProducts = async (name) => {
  try {
    const res = await api.get(`${BASE_URL}/search`, {
      params: {name},
    })
    console.log('SuccessSearchingProduct',res.data)
    return res.data
  } catch (err) {
    console.log('CantSearchProduct',err)
    throw err
  }
}

/* ================= SEARCH BY CATEGORY ================= */
export const searchProductsByCategory = async (categoryName) => {
  try {
    const res = await api.get(`${BASE_URL}/searchProductByCate/category/${categoryName}`);
    return res.data;
  } catch (err) {
    throw err;
  }
}