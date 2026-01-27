<template>
  <div class="dashboard-layout">
    <Sidebar ref="sidebarRef" />

    <div class="main-content">
      <Topbar @toggle-drawer="toggleSidebar" />

      <div class="content-wrapper">
        <v-container fluid class="pa-3 pa-sm-4">
          <v-row justify="center">
            <v-col cols="12" md="10" lg="8">
              <v-card
                elevation="0"
                rounded="lg"
                class="pa-4 pa-sm-6"
                style="border: 1px solid rgba(0, 0, 0, 0.08);"
              >
                <v-card-title class="text-h5 font-weight-bold mb-4 pa-0">
                  <v-icon icon="mdi-account-circle" class="mr-2" color="primary" />
                  Profile Information
                </v-card-title>

                <v-divider class="mb-6" />

                <div v-if="user">
                  <!-- Profile Header Section -->
                  <div class="profile-header mb-8">
                    <div class="d-flex flex-column flex-sm-row align-center align-sm-start gap-4">
                      <v-avatar
                        size="140"
                        class="profile-avatar"
                      >
                        <v-img
                          v-if="user.avatar?.url"
                          :src="user.avatar.url"
                          :alt="user.name"
                          cover
                        />
                        <v-icon
                          v-else
                          icon="mdi-account-circle"
                          size="140"
                          color="primary"
                        />
                      </v-avatar>
                      <div class="flex-grow-1 text-center text-sm-start">
                        <h2 class="text-h4 font-weight-bold mx-4 mb-4">{{ user.name }}</h2>
                        <div class="d-flex align-center justify-center justify-sm-start gap-2 mb-3">
                          <v-chip
                            :color="roleColor"
                            variant="flat"
                            size="default"
                            class="mx-4 text-capitalize"
                          >
                            <v-icon class="" start icon="mdi-account-badge" size="16" />
                            {{ user.role }}
                          </v-chip>
                       
                        </div>
                        <p class=" mx-4 text-body-1 text-medium-emphasis mb-0">
                          <v-icon icon="mdi-email-outline" size="16" class="mr-1" />
                          {{ user.email }}
                        </p>
                      </div>
                    </div>
                  </div>

                  <v-divider class="mb-6" />

                  <!-- Main Information Grid -->
                  <v-row>
                    <!-- Personal Information -->
                    <v-col cols="12" md="6">
                      <v-card
                        variant="outlined"
                        rounded="lg"
                        class="pa-5 h-100"
                      >
                        <div class="d-flex align-center mb-4">
                          <v-icon icon="mdi-account-details-outline" class="mr-2" color="primary" size="24" />
                          <h3 class="text-h6 font-weight-bold mb-0">Personal Information</h3>
                        </div>
                        <v-divider class="mb-4" />
                        <v-list density="comfortable" class="pa-0">
                          <v-list-item class="px-0 py-2">
                            <template v-slot:prepend>
                              <v-icon icon="mdi-account-outline" size="20" color="grey-darken-1" />
                            </template>
                            <v-list-item-title class="text-caption text-medium-emphasis mb-1">
                              Full Name
                            </v-list-item-title>
                            <v-list-item-subtitle class="text-body-1 font-weight-medium">
                              {{ user.name }}
                            </v-list-item-subtitle>
                          </v-list-item>
                          <v-list-item class="px-0 py-2">
                            <template v-slot:prepend>
                              <v-icon icon="mdi-email-outline" size="20" color="grey-darken-1" />
                            </template>
                            <v-list-item-title class="text-caption text-medium-emphasis mb-1">
                              Email Address
                            </v-list-item-title>
                            <v-list-item-subtitle class="text-body-1 font-weight-medium">
                              {{ user.email }}
                            </v-list-item-subtitle>
                          </v-list-item>
                          <v-list-item class="px-0 py-2">
                            <template v-slot:prepend>
                              <v-icon icon="mdi-shield-account-outline" size="20" color="grey-darken-1" />
                            </template>
                            <v-list-item-title class="text-caption text-medium-emphasis mb-1">
                              Role
                            </v-list-item-title>
                            <v-list-item-subtitle>
                              <v-chip
                                :color="roleColor"
                                variant="flat"
                                size="small"
                                class="text-capitalize"
                              >
                                {{ user.role }}
                              </v-chip>
                            </v-list-item-subtitle>
                          </v-list-item>
                        </v-list>
                      </v-card>
                    </v-col>

                    <!-- Student Details -->
                    <v-col cols="12" md="6" v-if="user.studentDetailes">
                      <v-card
                        variant="outlined"
                        rounded="lg"
                        class="pa-5 h-100"
                      >
                        <div class="d-flex align-center mb-4">
                          <v-icon icon="mdi-school-outline" class="mr-2" color="primary" size="24" />
                          <h3 class="text-h6 font-weight-bold mb-0">Academic Information</h3>
                        </div>
                        <v-divider class="mb-4" />
                        <v-list density="comfortable" class="pa-0">
                          <v-list-item v-if="user.studentDetailes.universityNumber" class="px-0 py-2">
                            <template v-slot:prepend>
                              <v-icon icon="mdi-identifier" size="20" color="grey-darken-1" />
                            </template>
                            <v-list-item-title class="text-caption text-medium-emphasis mb-1">
                              University Number
                            </v-list-item-title>
                            <v-list-item-subtitle class="text-body-1 font-weight-medium">
                              {{ user.studentDetailes.universityNumber }}
                            </v-list-item-subtitle>
                          </v-list-item>
                          <v-list-item v-if="user.studentDetailes.skills" class="px-0 py-2">
                            <template v-slot:prepend>
                              <v-icon icon="mdi-code-tags" size="20" color="grey-darken-1" />
                            </template>
                            <v-list-item-title class="text-caption text-medium-emphasis mb-1">
                              Skills
                            </v-list-item-title>
                            <v-list-item-subtitle class="text-body-1 font-weight-medium">
                              {{ user.studentDetailes.skills }}
                            </v-list-item-subtitle>
                          </v-list-item>
                        </v-list>
                      </v-card>
                    </v-col>
                  </v-row>

                  <!-- Permissions Section -->
               
                </div>

                <div v-else class="text-center pa-8">
                  <v-progress-circular
                    indeterminate
                    color="primary"
                    size="48"
                  />
                  <p class="text-body-1 text-medium-emphasis mt-4 mb-0">
                    Loading profile information...
                  </p>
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
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'

const store = useStore()
const sidebarRef = ref(null)

const user = computed(() => store.getters['auth/user'])

const roleColor = computed(() => {
  if (!user.value?.role) return 'grey'
  const role = user.value.role.toLowerCase()
  if (role === 'admin') return 'error'
  if (role === 'student') return 'primary'
  if (role === 'supervisor') return 'success'
  return 'grey'
})

const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.drawer = !sidebarRef.value.drawer
  }
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  try {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  } catch {
    return dateString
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
  background-color: #f5f5f5;
  padding-top: 16px;
  padding-bottom: 16px;
}

.profile-header {
  padding: 8px 0;
}

.profile-avatar {
  border: 3px solid rgba(99, 102, 241, 0.2);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

@media (max-width: 960px) {
  .main-content {
    width: 100%;
  }
}
</style>

