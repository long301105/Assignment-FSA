import api from "./axios";
import { jwtDecode } from 'jwt-decode';
const BASE_URL = '/auth';

export const getAuthStatus = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    return { isAuthenticated: false, user: null };
  }

  try {
    const decoded = jwtDecode(token);

    console.log("JWT Decoded:", decoded);

    // Token hết hạn
    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      return { isAuthenticated: false, user: null };
    }

    return {
      isAuthenticated: true,
      user: {
        userId: decoded.sub,        
        username: decoded.username, 
        fullname: decoded.fullname,
        birthdate:decoded.birthdate, 
        role: decoded.role,         
      },
    };
  } catch (err) {
    console.error("JWT decode error:", err);
    localStorage.removeItem("token");
    return { isAuthenticated: false, user: null };
  }
};


export const register = async (username, password, fullname, birthdate) => {
  try {
    const response = await api.post(`${BASE_URL}/register`, {
      username,
      password,
      fullname,
      birthdate,
    });

    return response.data;
  } catch (error) {
    const data = error?.response?.data;

    // Validation error (Spring Boot)
    if (data?.errors) {
      const firstKey = Object.keys(data.errors)[0];
      throw new Error(data.errors[firstKey][0]);
    }

    if (data?.message) {
      throw new Error(data.message);
    }

    throw new Error(error.message || "Register failed");
  }
};
export const login = async (username, password) => {
  try {
    const res = await api.post(`${BASE_URL}/login`, {
      username,
      password,
    });

    const token = res.data.token;

    // Lưu token
    localStorage.setItem("token", token);

    return token;
  } catch (error) {
    const data = error?.response?.data;

    if (data?.message) {
      throw new Error(data.message);
    }

    throw new Error("Login failed");
  }
};
