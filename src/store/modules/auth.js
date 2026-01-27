import apiClient from '@/api/axios'

const getStoredUser = () => {
    try {
        const stored = localStorage.getItem('user')
        return stored ? JSON.parse(stored) : null
    } catch {
        return null
    }
}

const state = {
    user: getStoredUser(),
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null
}

const mutations = {
    SET_LOADING(state, loading) {
        state.loading = loading
    },
    SET_ERROR(state, error) {
        state.error = error
    },
    SET_USER(state, user) {
        state.user = user
        if (user) {
            localStorage.setItem('user', JSON.stringify(user))
        } else {
            localStorage.removeItem('user')
        }
    },
    SET_TOKEN(state, token) {
        state.token = token
        if (token) {
            localStorage.setItem('token', token)
        } else {
            localStorage.removeItem('token')
        }
    },
    CLEAR_AUTH(state) {
        state.user = null
        state.token = null
        state.error = null
        localStorage.removeItem('token')
        localStorage.removeItem('user')
    }
}

const actions = {
    async login({ commit }, { email, password }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const response = await apiClient.post('/auth/login', {
                email,
                password
            })

            const { token, data: user } = response.data

            if (!user || !token) {
                throw new Error('Invalid response format from server')
            }

            commit('SET_TOKEN', token)
            commit('SET_USER', user)
            commit('SET_LOADING', false)

            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Login failed. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            }
            commit('SET_ERROR', errorMessage)
            commit('SET_LOADING', false)
            return { success: false, error: errorMessage }
        }
    },

    async register({ commit }, formData) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            // FormData will be handled automatically by axios
            const response = await apiClient.post('/auth', formData)

            const { token, data: user } = response.data

            commit('SET_TOKEN', token)
            commit('SET_USER', user)
            commit('SET_LOADING', false)

            return { success: true, data: response.data }
        } catch (error) {
            // Error is already transformed by axios interceptor
            let errorMessage = 'Registration failed. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            }
            commit('SET_ERROR', errorMessage)
            commit('SET_LOADING', false)
            return { success: false, error: errorMessage }
        }
    },

    async logout({ commit }) {
        try {
            // Call logout API endpoint
            await apiClient.post('/auth/logout')
        } catch (error) {
            // Even if API call fails, clear local auth
            console.error('Logout API error:', error)
        } finally {
            // Always clear local auth state
            commit('CLEAR_AUTH')
        }
    },

    clearError({ commit }) {
        commit('SET_ERROR', null)
    },

    async forgotPassword({ commit }, { email }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const formData = new FormData()
            formData.append('email', email)

            const response = await apiClient.post('/auth/forgot-password', formData)

            commit('SET_LOADING', false)
            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to send password reset email. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            }
            commit('SET_ERROR', errorMessage)
            commit('SET_LOADING', false)
            return { success: false, error: errorMessage }
        }
    },

    async resetPassword({ commit }, { email, token, password, password_confirmation }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const formData = new FormData()
            formData.append('email', email)
            formData.append('token', token)
            formData.append('password', password)
            formData.append('password_confirmation', password_confirmation)

            const response = await apiClient.post('/auth/reset-password', formData)

            commit('SET_LOADING', false)
            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to reset password. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            }
            commit('SET_ERROR', errorMessage)
            commit('SET_LOADING', false)
            return { success: false, error: errorMessage }
        }
    }
}

const getters = {
    isAuthenticated: (state) => !!state.token,
    user: (state) => state.user,
    token: (state) => state.token,
    loading: (state) => state.loading,
    error: (state) => state.error
}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
}

