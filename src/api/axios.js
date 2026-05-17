import axios from 'axios'

const api = axios.create({
 baseURL: 'https://job-tracker-production-11f8.up.railway.app',
  withCredentials: true,
})

export default api