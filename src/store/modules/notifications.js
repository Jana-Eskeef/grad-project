import apiClient from '@/api/axios'

const state = {
    notifications: [],
    loading: false,
    error: null,
    unreadCount: 0
}

const mutations = {
    SET_LOADING(state, loading) {
        state.loading = loading
    },
    SET_ERROR(state, error) {
        state.error = error
    },
    SET_NOTIFICATIONS(state, notifications) {
        state.notifications = notifications
        state.unreadCount = notifications.filter(n => !n.isRead).length
    },
    MARK_AS_READ(state, notificationId) {
        const notification = state.notifications.find(n => n.id === notificationId)
        if (notification && !notification.isRead) {
            notification.isRead = true
            notification.readAt = new Date().toISOString()
            state.unreadCount = Math.max(0, state.unreadCount - 1)
        }
    },
    MARK_ALL_AS_READ(state) {
        state.notifications.forEach(n => {
            n.isRead = true
        })
        state.unreadCount = 0
    },
    CLEAR_ERROR(state) {
        state.error = null
    }
}

const actions = {
    async fetchNotifications({ commit }) {
        commit('SET_LOADING', true)
        commit('SET_ERROR', null)

        try {
            const response = await apiClient.get('/notifications')
            const notifications = response.data.data || []

            commit('SET_NOTIFICATIONS', notifications)
            commit('SET_LOADING', false)

            return { success: true, data: notifications }
        } catch (error) {
            let errorMessage = 'Failed to fetch notifications. Please try again.'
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

    async markAsRead({ commit }, notificationId) {
        try {
            await apiClient.get(`/notifications/${notificationId}/read`)

            commit('MARK_AS_READ', notificationId)
            return { success: true }
        } catch (error) {
            return { success: false, error: error.message || 'Failed to mark notification as read' }
        }
    },

    async markAllAsRead({ commit }) {
        try {
            await apiClient.get('/notifications/read')
            commit('MARK_ALL_AS_READ')
            return { success: true }
        } catch (error) {
            return { success: false, error: error.message || 'Failed to mark all as read' }
        }
    },

    clearError({ commit }) {
        commit('CLEAR_ERROR')
    }
}

const getters = {
    notifications: (state) => state.notifications,
    unreadCount: (state) => state.unreadCount,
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

