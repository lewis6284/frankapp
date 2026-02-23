import axios from 'axios'



//const API_BASE_URL = 'http://localhost:8000/api';
const API_BASE_URL = 'https://franklyjobslimitedcompany.bi/api';

//set ip adress here

const getToken = () => {
    return localStorage.getItem('access')
}

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

api.interceptors.request.use(
    (config) => {
        const token = getToken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

export default api