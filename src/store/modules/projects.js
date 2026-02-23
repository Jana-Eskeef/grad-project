import apiClient from '@/api/axios'

const state = {
    loading: false,
    error: null,
    successMessage: null,
    projects: [],
    pagination: {
        currentPage: 1,
        perPage: 10,
        total: 0
    }
}

const mutations = {
    SET_LOADING(state, loading) {
        state.loading = loading
    },
    SET_ERROR(state, error) {
        state.error = error
    },
    SET_SUCCESS_MESSAGE(state, message) {
        state.successMessage = message
    },
    SET_PROJECTS(state, projects) {
        state.projects = projects
    },
    SET_PAGINATION(state, pagination) {
        state.pagination = { ...state.pagination, ...pagination }
    },
    CLEAR_ERROR(state) {
        state.error = null
    },
    CLEAR_SUCCESS(state) {
        state.successMessage = null
    }
}

const actions = {
    async fetchProjects({ commit }, filters = {}) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const params = new URLSearchParams()

            // Add filters
            if (filters.status) {
                params.append('filter[status]', filters.status)
            }
            if (filters.search) {
                params.append('filter[search]', filters.search)
            }
            if (filters.perPage) {
                params.append('perPage', filters.perPage)
            }
            if (filters.page) {
                params.append('page', filters.page)
            }

            const queryString = params.toString()
            const url = `/project-request${queryString ? `?${queryString}` : ''}`

            const response = await apiClient.get(url)

            // Handle different response structures
            const responseData = response.data?.data || response.data
            const projects = Array.isArray(responseData) ? responseData : (responseData?.data || [])

            const pagination = {
                currentPage: response.data?.current_page || response.data?.page || filters.page || 1,
                perPage: response.data?.per_page || filters.perPage || 10,
                total: response.data?.total || response.data?.meta?.total || projects.length
            }

            commit('SET_PROJECTS', projects)
            commit('SET_PAGINATION', pagination)
            commit('SET_LOADING', false)

            return { success: true, data: projects, pagination }
        } catch (error) {
            let errorMessage = 'Failed to fetch projects. Please try again.'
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

    async createProject({ commit, dispatch }, formData) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        commit('SET_SUCCESS_MESSAGE', null)

        try {
            const response = await apiClient.post('/project-request', formData)

            const message =
                response.data?.message ||
                'Project request submitted successfully.'

            commit('SET_SUCCESS_MESSAGE', message)
            commit('SET_LOADING', false)

            // Refresh projects list after creating
            await dispatch('fetchProjects')

            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to submit project request. Please try again.'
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

    async updateProject({ commit }, { id, formData }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        commit('SET_SUCCESS_MESSAGE', null)

        try {
            const response = await apiClient.patch(`/project-request/${id}`, formData)

            const message =
                response.data?.message ||
                'Project updated successfully.'

            commit('SET_SUCCESS_MESSAGE', message)
            commit('SET_LOADING', false)

            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to update project. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            } else if (error.response?.data) {
                errorMessage = error.response.data.message || error.response.data.error || errorMessage
            }
            commit('SET_ERROR', errorMessage)
            commit('SET_LOADING', false)
            return { success: false, error: errorMessage }
        }
    },

    async deleteProject({ commit }, id) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        commit('SET_SUCCESS_MESSAGE', null)

        try {
            const response = await apiClient.delete(`/project-request/${id}`)

            const message =
                response.data?.message ||
                'Project deleted successfully.'

            commit('SET_SUCCESS_MESSAGE', message)
            commit('SET_LOADING', false)

            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to delete project. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            } else if (error.response?.data) {
                errorMessage = error.response.data.message || error.response.data.error || errorMessage
            }
            commit('SET_ERROR', errorMessage)
            commit('SET_LOADING', false)
            return { success: false, error: errorMessage }
        }
    },

    clearFeedback({ commit }) {
        commit('CLEAR_ERROR')
        commit('CLEAR_SUCCESS')
    }
}

const getters = {
    loading: (state) => state.loading,
    error: (state) => state.error,
    successMessage: (state) => state.successMessage,
    projects: (state) => state.projects,
    pagination: (state) => state.pagination
}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
}


