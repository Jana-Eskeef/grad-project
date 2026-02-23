import apiClient from '@/api/axios'

const state = {
    loading: false,
    error: null,
    successMessage: null,
    teams: [],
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
    SET_TEAMS(state, teams) {
        state.teams = teams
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
    async fetchOpenTeams({ commit }, filters = {}) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const params = new URLSearchParams()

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
            const url = `/open-teams${queryString ? `?${queryString}` : ''}`

            const response = await apiClient.get(url)

            const responseData = response.data?.data || response.data
            const teams = Array.isArray(responseData) ? responseData : (responseData?.data || [])

            const pagination = {
                currentPage: response.data?.current_page || response.data?.page || filters.page || 1,
                perPage: response.data?.per_page || filters.perPage || 10,
                total: response.data?.total || response.data?.meta?.total || teams.length
            }

            commit('SET_TEAMS', teams)
            commit('SET_PAGINATION', pagination)
            commit('SET_LOADING', false)

            return { success: true, data: teams, pagination }
        } catch (error) {
            let errorMessage = 'Failed to fetch open teams. Please try again.'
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

    async joinTeam({ commit }, teamId) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)
        commit('SET_SUCCESS_MESSAGE', null)

        try {
            const response = await apiClient.post('/join-request', { team_id: teamId })

            const message =
                response.data?.message ||
                'Join request submitted successfully.'

            commit('SET_SUCCESS_MESSAGE', message)
            commit('SET_LOADING', false)

            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to submit join request. Please try again.'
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
    teams: (state) => state.teams,
    pagination: (state) => state.pagination
}

export default {
    namespaced: true,
    state,
    mutations,
    actions,
    getters
}

