import api from "./axios";

const BASE_URLS = '/users/me';

export const getProfile = async() => {
     try {
    const res = await api.get(`${BASE_URLS}`)
    return res.data
  } catch (err) {
    console.error('ErrorGetAll',err)
    throw err
  }
};