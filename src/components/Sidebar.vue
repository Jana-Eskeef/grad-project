<template>
  <v-navigation-drawer
    v-model="drawer"
    :temporary="mobile"
    :permanent="!mobile"
    width="240"
    class="sidebar"
    elevation="0"
  >
    <!-- Logo and App Name -->
    <div class="pa-3 pa-sm-4 d-flex align-center">
      <v-icon 
        icon="mdi-view-dashboard" 
        size="24" 
        color="primary"
        class="mr-2"
      />
      <span class="text-h6 font-weight-bold" style="color: #6366F1;">
        ProjectFlow
      </span>
    </div>

    <v-divider class="mx-2 mb-1" />

    <!-- Navigation Items -->
    <v-list nav density="compact" class="px-2">
      <v-list-item
        v-for="item in navigationItems"
        :key="item.title"
        :prepend-icon="item.icon"
        :title="item.title"
        :value="item.route"
        :to="item.isLogout ? undefined : item.route"
        :class="item.isLogout ? 'logout-item' : ''"
        class="mb-1 rounded-lg"
        active-color="primary"
        @click="item.action ? item.action() : null"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { useDisplay } from 'vuetify'

const router = useRouter()
const store = useStore()
const { mobile } = useDisplay()

const drawer = ref(!mobile.value)

// Watch for mobile changes
watch(() => mobile.value, (newVal) => {
  drawer.value = !newVal
})

// Expose drawer for parent component
defineExpose({
  drawer
})

const navigationItems = computed(() => [
  {
    title: 'Dashboard',
    icon: 'mdi-view-dashboard-outline',
    route: '/home'
  },
  {
    title: 'Admin Dashboard',
    icon: 'mdi-account-tie',
    route: '/admin'
  },
  {
    title: 'Projects Review',
    icon: 'mdi-clipboard-list-outline',
    route: '/projects'
  },
  {
    title: 'My Team',
    icon: 'mdi-account-group-outline',
    route: '/my-team'
  },
  {
    title: 'Open Teams',
    icon: 'mdi-account-group',
    route: '/open-teams'
  },
  {
    title: 'Profile',
    icon: 'mdi-account-outline',
    route: '/profile'
  },
  {
    title: 'Settings',
    icon: 'mdi-cog-outline',
    route: '/settings'
  },
  {
    title: 'Logout',
    icon: 'mdi-logout',
    route: '/logout',
    isLogout: true,
    action: async () => {
      await store.dispatch('auth/logout')
      router.push('/login')
    }
  }
])
</script>

<style scoped>
.sidebar {
  border-right: 1px solid rgba(0, 0, 0, 0.08);
  background-color: #ffffff;
}

:deep(.v-list-item) {
  border-radius: 8px;
  margin-bottom: 2px;
  min-height: 40px;
}

:deep(.v-list-item__prepend) {
  margin-inline-end: 12px;
}

:deep(.v-list-item--active) {
  background-color: rgba(99, 102, 241, 0.1);
  color: #6366F1;
}

:deep(.v-list-item--active .v-icon) {
  color: #6366F1;
}

.logout-item :deep(.v-list-item-title) {
  color: #BA1A1A;
}

.logout-item :deep(.v-icon) {
  color: #BA1A1A;
}

.logout-item:hover {
  background-color: rgba(186, 26, 26, 0.1);
}
</style>

