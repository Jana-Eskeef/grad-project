<template>
  <div class="dashboard-layout">
    <!-- Sidebar -->
    <Sidebar ref="sidebarRef" />

    <!-- Main Content Area -->
    <div class="main-content">
      <!-- Topbar -->
      <Topbar @toggle-drawer="toggleSidebar" />

      <!-- Dashboard Content -->
      <div class="content-wrapper">
        <v-container fluid class="pa-3 pa-sm-4">
          <v-row justify="center">
            <v-col cols="12" sm="10" md="8" lg="6">
              <v-card
                elevation="0"
                rounded="lg"
                class="pa-4 pa-sm-5"
                style="border: 1px solid rgba(0, 0, 0, 0.08);"
              >
                <div class="text-center">
                  <v-card-title class="text-h5 text-sm-h4 font-weight-bold mb-2 pa-0 justify-center">
                    Admin Dashboard
                  </v-card-title>
                  <v-card-subtitle class="text-body-1 text-sm-h6 mb-3 pa-0 text-medium-emphasis">
                    Administrative controls and management
                  </v-card-subtitle>
                  <v-card-text class="pa-4">
                    <p class="text-body-2 text-sm-body-1 text-medium-emphasis mb-0">
                      Admin dashboard content will be displayed here.
                    </p>
                  </v-card-text>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'

const sidebarRef = ref(null)

const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.drawer = !sidebarRef.value.drawer
  }
}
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
  min-height: 0;
}

@media (max-width: 960px) {
  .main-content {
    width: 100%;
  }
}
</style>

