import axios from "axios"
import { getAccessToken } from "./tokenStore"

//axios.create() returns an object that already has methods like 
// .get(), .post(), .put(), .delete(), etc.
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

axiosClient.interceptors.request.use((config) => {
  const accessToken = getAccessToken()
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

export default axiosClient