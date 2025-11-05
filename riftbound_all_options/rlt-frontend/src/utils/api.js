import axios from 'axios'

const api = axios.create({ baseURL: '/api' })
api.interceptors.request.use(config=>{
  const token = localStorage.getItem('rlt_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
export const apiGet = (path) => api.get(path)
export const apiPost = (path, data) => api.post(path, data)
