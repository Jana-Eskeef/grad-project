import apiClient from '@/api/axios'

const state = {
    team: null,
    invitations: [],
    joinRequests: [],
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
    SET_TEAM(state, team) {
        state.team = team
    },
    SET_INVITATIONS(state, invitations) {
        state.invitations = invitations
    },
    SET_JOIN_REQUESTS(state, joinRequests) {
        state.joinRequests = joinRequests
    },
    CLEAR_ERROR(state) {
        state.error = null
    }
}

const actions = {
    async createTeam({ commit }, { name }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const response = await apiClient.post('/team', {
                name
            })

            const team = response.data

            commit('SET_TEAM', team)
            commit('SET_LOADING', false)

            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to create team. Please try again.'

            if (error.status === 403) {
                errorMessage = 'You cannot be the leader of more than one team. Please leave your current team before creating a new one.'
            } else if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            }

            commit('SET_ERROR', errorMessage)
            commit('SET_LOADING', false)
            return { success: false, error: errorMessage }
        }
    },

    async fetchMyTeam({ commit, dispatch }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const response = await apiClient.get('/myteam')
            const team = response.data.data

            commit('SET_TEAM', team)
            commit('SET_LOADING', false)

            if (team && team.id) {
                dispatch('fetchInvitations', team.id)
                dispatch('fetchJoinRequests')
            }

            return { success: true, data: team }
        } catch (error) {
            let errorMessage = 'Failed to fetch team data. Please try again.'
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

    async updateTeam({ commit }, { id, name }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const response = await apiClient.patch(`/team/${id}`, {
                name
            })

            const team = response.data.data || response.data

            commit('SET_TEAM', team)
            commit('SET_LOADING', false)

            return { success: true, data: team }
        } catch (error) {
            let errorMessage = 'Failed to update team. Please try again.'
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

    async deleteTeam({ commit }, id) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            await apiClient.delete(`/team/${id}`)

            commit('SET_TEAM', null)
            commit('SET_INVITATIONS', [])
            commit('SET_LOADING', false)

            return { success: true }
        } catch (error) {
            let errorMessage = 'Failed to delete team. Please try again.'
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

    async inviteMembers({ commit, state, dispatch }, { teamId, emails }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const formData = new FormData()
            emails.forEach((email) => {
                formData.append('emails[]', email)
            })

            const response = await apiClient.post(`/${teamId}/invite`, formData)

            commit('SET_LOADING', false)

            // Refresh invitations list
            dispatch('fetchInvitations', teamId)

            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to send invitations. Please try again.'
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

    async fetchInvitations({ commit }, teamId) {
        try {
            const response = await apiClient.get(`/${teamId}/invitations`)
            commit('SET_INVITATIONS', response.data.data || [])
            return { success: true, data: response.data.data }
        } catch (error) {
            console.error('Failed to fetch invitations:', error)
            return { success: false, error: error.message }
        }
    },

    async acceptInvitation({ commit }, { token }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const formData = new FormData()
            formData.append('token', token)

            const response = await apiClient.post('/accept', formData)

            commit('SET_LOADING', false)
            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to accept invitation. Please try again.'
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

    async removeMember({ commit }, { teamId, memberId }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            await apiClient.delete(`/${teamId}/remove/${memberId}`)

            commit('SET_LOADING', false)
            return { success: true }
        } catch (error) {
            let errorMessage = 'Failed to remove team member. Please try again.'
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

    async fetchJoinRequests({ commit }) {
        try {
            const response = await apiClient.get('/join-request')
            const joinRequests = response.data.data || response.data || []
            commit('SET_JOIN_REQUESTS', joinRequests)
            return { success: true, data: joinRequests }
        } catch (error) {
            console.error('Failed to fetch join requests:', error)
            commit('SET_JOIN_REQUESTS', [])
            return { success: false, error: error.message }
        }
    },

    async acceptJoinRequest({ commit, dispatch }, requestId) {
        try {
            const response = await apiClient.post(`/team-join-requests/${requestId}/accept`)
            
            await dispatch('fetchJoinRequests')
            await dispatch('fetchMyTeam')
            
            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to accept join request. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            }
            return { success: false, error: errorMessage }
        }
    },

    async rejectJoinRequest({ commit, dispatch }, requestId) {
        try {
            const response = await apiClient.post(`/team-join-requests/${requestId}/reject`)
            
            await dispatch('fetchJoinRequests')
            
            return { success: true, data: response.data }
        } catch (error) {
            let errorMessage = 'Failed to reject join request. Please try again.'
            if (error.message) {
                errorMessage = error.message
            } else if (error.data) {
                errorMessage = error.data.message || error.data.error || JSON.stringify(error.data)
            }
            return { success: false, error: errorMessage }
        }
    },

    clearError({ commit }) {
        commit('CLEAR_ERROR')
    }
}

const getters = {
    team: (state) => state.team,
    invitations: (state) => state.invitations,
    joinRequests: (state) => state.joinRequests,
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

