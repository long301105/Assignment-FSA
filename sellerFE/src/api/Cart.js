import api from "./axios";
const BASE_URL = '/cart';

export const getAllCart  = async () => {
 try {
    const res = await api.get(`${BASE_URL}`)
    console.log('GetAllCart Success',res)
    return res.data
 } catch (error) {
    console.log('ErrorGetAllCart',error)
    throw error
 }
}

export const addCart = async (productId, quantity = 1) => {
  try {
    const res = await api.post(`${BASE_URL}/add`, {
      productId,
      quantity,
    })
    console.log("AddCart Success", res)
    return res.data
  } catch (error) {
    console.error("ErrorAddCart", error)
    throw error
  }
}
//up 1 item
export const updateCartItem = async (itemId, quantity) => {
  try {
    const res = await api.put(
      `${BASE_URL}/item/${itemId}`,
      null,
      {
        params: { quantity },
      }
    )
    console.log("UpdateCartItem Success", res)
    return res.data
  } catch (error) {
    console.error("ErrorUpdateCartItem", error)
    throw error
  }
}
//xóa 1 item 
export const removeCartItem = async (itemId) => {
  try {
    const res = await api.delete(`${BASE_URL}/item/${itemId}`)
    console.log("RemoveCartItem Success", res)
    return res.data
  } catch (error) {
    console.error("ErrorRemoveCartItem", error)
    throw error
  }
}
//xóa toàn bộ giỏ hàng
export const clearCart = async () => {
  try {
    const res = await api.delete(BASE_URL)
    console.log("ClearCart Success", res)
    return res.data
  } catch (error) {
    console.error("ErrorClearCart", error)
    throw error
  }
}