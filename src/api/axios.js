import axios from 'axios'

const apiClient = axios.create({
    baseURL: 'https://graduation.mustafafares.com/api',
    headers: {
        'Content-Type': 'application/json'
    }
})

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        // Add auth token if available
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        // Remove Content-Type for FormData to let browser set it with boundary
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type']
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor
apiClient.interceptors.response.use(
    (response) => {
        return response
    },
    (error) => {
        // Handle common errors
        if (error.response) {
            // Server responded with error status
            const errorData = error.response.data || {}
            return Promise.reject({
                ...errorData,
                status: error.response.status,
                response: error.response
            })
        } else if (error.request) {
            // Request made but no response received
            return Promise.reject({ message: 'Network error. Please check your connection.' })
        } else {
            // Something else happened
            return Promise.reject({ message: error.message || 'An unexpected error occurred' })
        }
    }
)

export default apiClient

