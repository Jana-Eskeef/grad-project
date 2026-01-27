<template>
  <v-app-bar
    elevation="0"
    height="44"
    class="topbar"
  >
    <!-- Menu Toggle Button -->
    <v-app-bar-nav-icon
      variant="text"
      @click="toggleDrawer"
      class="mr-2"
    />

    <v-spacer />

    <!-- Notification Bell -->
    <v-menu location="bottom end" offset="8" max-width="400">
      <template v-slot:activator="{ props }">
        <v-btn
          icon
          variant="text"
          class="mr-4"
          size="large"
          v-bind="props"
        >
          <v-icon icon="mdi-bell-outline" size="20" />
          <v-badge
            v-if="unreadCount > 0"
            :content="unreadCount > 99 ? '99+' : unreadCount.toString()"
            color="error"
            overlap
          >
          </v-badge>
        </v-btn>
      </template>
      <v-card rounded="lg" min-width="320">
        <v-card-title class="d-flex align-center justify-space-between pa-4">
          <span class="text-h6 font-weight-bold">Notifications</span>
          <v-btn
            v-if="notifications.length > 0"
            icon="mdi-refresh"
            variant="text"
            size="small"
            :loading="loading"
            @click="fetchNotifications"
          ></v-btn>
        </v-card-title>
        <v-divider />
        <div style="max-height: 400px; overflow-y: auto;">
          <template v-if="loading && notifications.length === 0">
            <div class="text-center pa-4">
              <v-progress-circular
                indeterminate
                color="primary"
                size="24"
              ></v-progress-circular>
              <p class="text-body-2 text-medium-emphasis mt-2 mb-0">
                Loading notifications...
              </p>
            </div>
          </template>
          <template v-else-if="notifications.length === 0">
            <div class="text-center pa-8">
              <v-icon icon="mdi-bell-off-outline" size="48" color="grey-lighten-1" class="mb-2"></v-icon>
              <p class="text-body-2 text-medium-emphasis mb-0">
                No notifications
              </p>
            </div>
          </template>
          <template v-else>
            <v-list density="compact" class="pa-0">
              <v-list-item
                v-for="notification in notifications"
                :key="notification.id"
                :class="{ 'bg-grey-lighten-5': !notification.isRead }"
                @click="handleNotificationClick(notification)"
              >
                <template v-slot:prepend>
                  <v-avatar
                    :color="notification.isRead ? 'grey-lighten-3' : 'primary'"
                    size="40"
                  >
                    <v-icon
                      :icon="notification.isRead ? 'mdi-bell-outline' : 'mdi-bell'"
                      :color="notification.isRead ? 'grey-darken-1' : 'white'"
                      size="20"
                    ></v-icon>
                  </v-avatar>
                </template>
                <v-list-item-title class="text-body-2 font-weight-medium mb-1">
                  {{ notification.data?.message || 'Notification' }}
                </v-list-item-title>
                <v-list-item-subtitle class="text-caption text-medium-emphasis">
                  {{ notification.createdAt }}
                </v-list-item-subtitle>
                <template v-slot:append>
                  <v-chip
                    v-if="!notification.isRead"
                    color="primary"
                    size="x-small"
                    variant="flat"
                  ></v-chip>
                </template>
              </v-list-item>
            </v-list>
          </template>
        </div>
        <v-divider v-if="notifications.length > 0" />
        <v-card-actions v-if="notifications.length > 0" class="pa-2">
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            size="small"
            @click="clearNotifications"
          >
            Mark all as read
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-menu>

    <!-- User Avatar -->
    <v-menu location="bottom end">
      <template v-slot:activator="{ props }">
        <v-btn
          icon
          variant="text"
          v-bind="props"
          class="mr-2"
        >
          <v-avatar size="36" color="primary">
            <v-img
              v-if="userAvatar"
              :src="userAvatar"
              :alt="userName"
              cover
            />
            <v-icon
              v-else
              icon="mdi-account"
              color="white"
              size="20"
            />
          </v-avatar>
        </v-btn>
      </template>
      <v-list>
        <v-list-item to="/profile">
          <v-list-item-title>{{ userName }}</v-list-item-title>
        </v-list-item>
        <v-divider />
        <v-list-item @click="handleLogout">
          <v-list-item-title class="text-error">Logout</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const store = useStore()

const user = computed(() => store.getters['auth/user'])
const userName = computed(() => user.value?.name || 'User')
const userAvatar = computed(() => user.value?.avatar?.url || null)

const notifications = computed(() => store.getters['notifications/notifications'])
const unreadCount = computed(() => store.getters['notifications/unreadCount'])
const loading = computed(() => store.getters['notifications/loading'])

const emit = defineEmits(['toggle-drawer'])

const toggleDrawer = () => {
  emit('toggle-drawer')
}

const fetchNotifications = async () => {
  await store.dispatch('notifications/fetchNotifications')
}

const handleNotificationClick = async (notification) => {
  if (!notification.isRead) {
    await store.dispatch('notifications/markAsRead', notification.id)
  }

  if (notification.data?.team_id) {
    router.push('/my-team')
  }
}

const clearNotifications = async () => {
  await store.dispatch('notifications/markAllAsRead')
}

const handleLogout = async () => {
  await store.dispatch('auth/logout')
  router.push('/login')
}

watch(() => store.getters['auth/isAuthenticated'], (isAuthenticated) => {
  if (isAuthenticated) {
    fetchNotifications()
  }
}, { immediate: true })

onMounted(() => {
  if (store.getters['auth/isAuthenticated']) {
    fetchNotifications()
  }
})
</script>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 999;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  background-color: #ffffff;
}
</style>

