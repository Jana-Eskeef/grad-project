<template>
  <div class="dashboard-layout">
    <Sidebar ref="sidebarRef" />

    <div class="main-content">
      <Topbar @toggle-drawer="toggleSidebar" />

      <div class="content-wrapper">
        <v-container fluid class="pa-3 pa-sm-4">
          <v-row justify="center">
            <v-col cols="12" sm="11" md="10" lg="10" xl="9">
              <!-- Page Title -->
              <div class="text-h4 text-sm-h3 font-weight-bold mb-6">
                Open Teams
              </div>

              <!-- Feedback messages -->
              <v-alert
                v-if="error"
                type="error"
                variant="tonal"
                class="mb-4"
                rounded="lg"
                closable
                @click:close="clearFeedback"
              >
                {{ error }}
              </v-alert>
              <v-alert
                v-if="successMessage"
                type="success"
                variant="tonal"
                class="mb-4"
                rounded="lg"
                closable
                @click:close="clearFeedback"
              >
                {{ successMessage }}
              </v-alert>

              <!-- Search Filter -->
              <v-card
                elevation="0"
                rounded="lg"
                class="mb-4 pa-3"
                style="border: 1px solid rgba(0, 0, 0, 0.08);"
              >
                <v-row dense>
                  <v-col cols="12" sm="8" md="6">
                    <v-text-field
                      v-model="filters.search"
                      label="Search Teams"
                      placeholder="Search by name or description..."
                      prepend-inner-icon="mdi-magnify"
                      variant="outlined"
                      density="compact"
                      rounded="xl"
                      hide-details
                      clearable
                      @update:model-value="handleFilterChange"
                    />
                  </v-col>
                  <v-col cols="12" sm="4" md="3">
                    <v-select
                      v-model="filters.perPage"
                      :items="perPageOptions"
                      label="Per Page"
                      variant="outlined"
                      density="compact"
                      rounded="xl"
                      hide-details
                      @update:model-value="handleFilterChange"
                    />
                  </v-col>
                  <v-col cols="12" sm="12" md="3" class="d-flex align-center">
                    <v-btn
                      variant="outlined"
                      color="primary"
                      rounded="xl"
                      size="small"
                      block
                      @click="resetFilters"
                    >
                      Reset
                    </v-btn>
                  </v-col>
                </v-row>
              </v-card>

              <!-- Loading State -->
              <div v-if="loading && teams.length === 0" class="text-center pa-8">
                <v-progress-circular
                  indeterminate
                  color="primary"
                  size="64"
                  class="mb-4"
                ></v-progress-circular>
                <p class="text-body-1 text-medium-emphasis">
                  Loading teams...
                </p>
              </div>

              <!-- Empty State -->
              <v-card
                v-else-if="teams.length === 0"
                elevation="0"
                rounded="lg"
                class="pa-8 text-center"
                style="border: 1px solid rgba(0, 0, 0, 0.08);"
              >
                <v-icon icon="mdi-account-group-off" size="64" color="grey-lighten-1" class="mb-4"></v-icon>
                <p class="text-h6 font-weight-medium mb-2">No teams found</p>
                <p class="text-body-2 text-medium-emphasis mb-0">
                  Try adjusting your search criteria or check back later.
                </p>
              </v-card>

              <!-- Teams Grid -->
              <v-row v-else>
                <v-col
                  v-for="team in teams"
                  :key="team.id"
                  cols="12"
                  sm="6"
                  md="4"
                >
                  <v-card
                    elevation="0"
                    rounded="lg"
                    class="team-card h-100"
                    style="border: 1px solid rgba(0, 0, 0, 0.08);"
                  >
                    <v-card-text class="pa-4">
                      <!-- Team Icon and Name -->
                      <div class="d-flex align-center mb-3">
                        <v-avatar
                          :color="getTeamColor(team)"
                          size="48"
                          class="mr-3"
                        >
                          <v-icon
                            :icon="getTeamIcon(team)"
                            :color="getTeamIconColor(team)"
                            size="24"
                          ></v-icon>
                        </v-avatar>
                        <div class="flex-grow-1">
                          <div class="text-h6 font-weight-bold">
                            {{ team.name || 'Unnamed Team' }}
                          </div>
                        </div>
                      </div>

                      <!-- Member Count -->
                      <div class="mb-3">
                        <span class="text-body-2 text-medium-emphasis">
                          {{ getMemberCount(team) }}/{{ getMaxMembers(team) }} Members
                        </span>
                      </div>

                      <!-- Description -->
                      <div class="mb-4">
                        <p class="text-body-2 text-medium-emphasis mb-0" style="min-height: 48px;">
                          {{ getTeamDescription(team) }}
                        </p>
                      </div>

                      <!-- Join Request Button -->
                      <v-btn
                        color="primary"
                        variant="outlined"
                        block
                        rounded="lg"
                        :loading="joiningTeamId === team.id && loading"
                        :disabled="loading || joiningTeamId === team.id || isTeamFull(team)"
                        prepend-icon="mdi-plus"
                        @click="handleJoinRequest(team)"
                      >
                        {{ isTeamFull(team) ? 'Team Full' : 'Join Request' }}
                      </v-btn>
                    </v-card-text>
                  </v-card>
                </v-col>
              </v-row>

              <!-- Pagination -->
              <div v-if="pagination.total > pagination.perPage" class="d-flex align-center justify-space-between mt-6">
                <div class="text-body-2 text-medium-emphasis">
                  Showing {{ ((pagination.currentPage - 1) * pagination.perPage) + 1 }} to 
                  {{ Math.min(pagination.currentPage * pagination.perPage, pagination.total) }} 
                  of {{ pagination.total }} teams
                </div>
                <v-pagination
                  :model-value="filters.page"
                  :length="Math.ceil(pagination.total / pagination.perPage)"
                  :total-visible="5"
                  rounded="lg"
                  @update:model-value="(val) => { filters.page = val; fetchTeams() }"
                />
              </div>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'

const store = useStore()
const sidebarRef = ref(null)
const joiningTeamId = ref(null)

const filters = reactive({
  search: '',
  perPage: 12,
  page: 1
})

const perPageOptions = [
  { title: '12', value: 12 },
  { title: '24', value: 24 },
  { title: '48', value: 48 }
]

const loading = computed(() => store.getters['openTeams/loading'])
const error = computed(() => store.getters['openTeams/error'])
const successMessage = computed(() => store.getters['openTeams/successMessage'])
const teams = computed(() => store.getters['openTeams/teams'])
const pagination = computed(() => store.getters['openTeams/pagination'])

const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.drawer = !sidebarRef.value.drawer
  }
}

const clearFeedback = () => {
  store.dispatch('openTeams/clearFeedback')
}

const getMemberCount = (team) => {
  if (!team) return 0
  const leaderCount = team.leader ? 1 : 0
  const membersCount = team.members?.length || 0
  return leaderCount + membersCount
}

const getMaxMembers = (team) => {
  return team.project?.maxNumber || team.maxNumber || 5
}

const isTeamFull = (team) => {
  return getMemberCount(team) >= getMaxMembers(team)
}

const getTeamDescription = (team) => {
  if (team.project?.description) {
    return team.project.description.length > 120
      ? team.project.description.substring(0, 120) + '...'
      : team.project.description
  }
  return 'A collaborative team working together on innovative projects.'
}

const getTeamColor = (team) => {
  const colors = [
    'green-lighten-4',
    'purple-lighten-4',
    'pink-lighten-4',
    'grey-lighten-2',
    'blue-lighten-4',
    'orange-lighten-4'
  ]
  const index = (team.id || 0) % colors.length
  return colors[index]
}

const getTeamIcon = (team) => {
  const icons = [
    'mdi-target',
    'mdi-brain',
    'mdi-leaf',
    'mdi-chip',
    'mdi-code-tags',
    'mdi-chart-line'
  ]
  const index = (team.id || 0) % icons.length
  return icons[index]
}

const getTeamIconColor = (team) => {
  const colors = [
    'green-darken-2',
    'purple-darken-2',
    'pink-darken-2',
    'grey-darken-2',
    'blue-darken-2',
    'orange-darken-2'
  ]
  const index = (team.id || 0) % colors.length
  return colors[index]
}

const fetchTeams = async () => {
  const filterParams = {}
  if (filters.search) filterParams.search = filters.search
  filterParams.perPage = filters.perPage
  filterParams.page = filters.page
  
  await store.dispatch('openTeams/fetchOpenTeams', filterParams)
}

const handleFilterChange = () => {
  filters.page = 1
  fetchTeams()
}

const resetFilters = () => {
  filters.search = ''
  filters.perPage = 12
  filters.page = 1
  fetchTeams()
}

const handleJoinRequest = async (team) => {
  if (!team.id) return
  
  joiningTeamId.value = team.id
  const result = await store.dispatch('openTeams/joinTeam', team.id)
  
  if (result.success) {
    await fetchTeams()
  }
  
  joiningTeamId.value = null
}

onMounted(() => {
  fetchTeams()
})
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
  background-color: #fff;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  width: 100%;
}

@media (min-width: 960px) {
  .dashboard-layout {
    position: relative;
  }
  
  .main-content {
    margin-left: 0;
  }
  
  .content-wrapper {
    width: 100%;
  }
}

.content-wrapper {
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background-color: #fff;
  min-height: 0;
}

.team-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.team-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1) !important;
}

@media (max-width: 960px) {
  .main-content {
    width: 100%;
  }
}
</style>

