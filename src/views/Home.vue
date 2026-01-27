<template>
  <div class="dashboard-layout">
    <!-- Sidebar -->
    <Sidebar ref="sidebarRef" />

    <!-- Main Content Area -->
    <div class="main-content">
      <!-- Topbar -->
      <Topbar @toggle-drawer="toggleSidebar" />

      <!-- Success Banner -->
      <v-snackbar
        v-model="showSuccessBanner"
        :timeout="5000"
        color="success"
        location="top"
        variant="elevated"
      >
        <div class="d-flex align-center">
          <v-icon icon="mdi-check-circle" class="mr-3" size="24" />
          <span class="text-h6">{{ successMessage }}</span>
        </div>
        <template v-slot:actions>
          <v-btn
            variant="text"
            icon="mdi-close"
            @click="showSuccessBanner = false"
          />
        </template>
      </v-snackbar>

      <!-- Dashboard Content -->
      <div class="content-wrapper">
        <v-container fluid class="pa-3 pa-sm-4">
          <!-- Welcome Section -->
          <v-row justify="center" class="mb-4">
            <v-col cols="12" sm="10" md="8" lg="6">
              <v-card
                elevation="0"
                rounded="lg"
                class="pa-4 pa-sm-5"
                style="border: 1px solid rgba(0, 0, 0, 0.08);"
              >
                <div class="text-center">
                  <v-card-title class="text-h5 text-sm-h4 font-weight-bold mb-2 pa-0 justify-center">
                    Welcome to ProjectFlow!
                  </v-card-title>
                  <v-card-subtitle class="text-body-1 text-sm-h6 mb-3 pa-0 text-medium-emphasis">
                    Your project management dashboard
                  </v-card-subtitle>
                  <v-card-text class="pa-4">
                    <p class="text-body-2 text-sm-body-1 text-medium-emphasis mb-0">
                      You have successfully logged in to ProjectFlow. 
                      Start managing your projects and collaborating with your team.
                    </p>
                  </v-card-text>
                </div>
              </v-card>
            </v-col>
          </v-row>

          <!-- Stats Cards -->
        </v-container>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'
import StatsCard from '@/components/StatsCard.vue'

const route = useRoute()
const router = useRouter()
const store = useStore()

const sidebarRef = ref(null)
const showSuccessBanner = ref(false)
const successMessage = ref('')

const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.drawer = !sidebarRef.value.drawer
  }
}

onMounted(() => {
  // Check if we should show success banner from query params
  const message = route.query.message
  const type = route.query.type || 'login'
  
  if (message) {
    if (type === 'register') {
      successMessage.value = 'Successfully registered! Welcome to ProjectFlow.'
    } else {
      successMessage.value = 'Successfully logged in! Welcome back to ProjectFlow.'
    }
    showSuccessBanner.value = true
    
    // Clean up query params after showing banner
    router.replace({ query: {} })
  }
})
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  width: 100%;
}

.content-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  min-height: 0; /* Allows flex child to shrink */
}

@media (max-width: 960px) {
  .main-content {
    width: 100%;
  }
}
</style>
