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
            <v-col cols="12" sm="11" md="10" lg="10" xl="9">
              <!-- Loading State -->
              <v-card
                v-if="loading && projects.length === 0"
                elevation="0"
                rounded="lg"
                class="pa-4 pa-sm-5"
                style="border: 1px solid rgba(0, 0, 0, 0.08);"
              >
                <div class="text-center">
                  <v-progress-circular
                    indeterminate
                    color="primary"
                    class="mb-3"
                  ></v-progress-circular>
                  <p class="text-body-2 text-medium-emphasis mb-0">
                    Loading projects...
                  </p>
                </div>
              </v-card>

              <!-- Create Project Form (shown when no projects) -->
              <v-card
                v-else-if="projects.length === 0"
                elevation="0"
                rounded="lg"
                class="pa-4 pa-sm-5"
                style="border: 1px solid rgba(0, 0, 0, 0.08);"
              >
                <!-- Header -->
                <v-card-title class="text-h5 text-sm-h4 font-weight-bold mb-1 pa-0">
                  Submit New Project Proposal
                </v-card-title>

                <!-- Important Info Alert -->
                <v-alert
                  type="info"
                  variant="tonal"
                  border="start"
                  color="primary"
                  class="mt-4 mb-6"
                >
                  <div class="d-flex flex-column">
                    <span class="font-weight-medium mb-1">Important Information</span>
                    <span class="text-body-2 text-medium-emphasis">
                      Only one project can be accepted per team. Please ensure your submission is final before requesting review.
                    </span>
                  </div>
                </v-alert>

                <!-- Feedback messages -->
                <v-alert
                  v-if="error"
                  type="error"
                  variant="tonal"
                  class="mb-4"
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
                  closable
                  @click:close="clearFeedback"
                >
                  {{ successMessage }}
                </v-alert>

                <!-- Project Details -->
                <v-card-subtitle class="text-body-1 mb-4 pa-0 text-medium-emphasis">
                  Project Details
                </v-card-subtitle>

                <v-form ref="formRef" @submit.prevent="handleSubmit">
                  <v-row>
                    <v-col cols="12">
                      <v-text-field
                        v-model="form.title"
                        label="Project Title"
                        placeholder="e.g., AI-Powered Study Assistant"
                        variant="outlined"
                        :rules="[rules.required]"
                        :disabled="loading"
                        class="mb-4"
                        required
                      />
                    </v-col>

                    <v-col cols="12">
                      <v-textarea
                        v-model="form.description"
                        label="Project Description"
                        placeholder="Provide a detailed overview of your project, including its objectives, methodology, and expected outcomes."
                        variant="outlined"
                        rows="5"
                        :rules="[rules.required]"
                        :disabled="loading"
                        class="mb-4"
                        required
                      />
                    </v-col>

                    <v-col cols="12">
                      <v-text-field
                        v-model="form.tools"
                        label="Required Tools & Technologies"
                        placeholder="e.g., React, Python, TensorFlow (comma-separated)"
                        variant="outlined"
                        :rules="[rules.required]"
                        :disabled="loading"
                        class="mb-4"
                        required
                      />
                    </v-col>

                    <v-col cols="12">
                      <v-file-input
                        v-model="form.files"
                        label="Supporting Documents"
                        prepend-icon="mdi-paperclip"
                        variant="outlined"
                        multiple
                        show-size
                        :disabled="loading"
                        class="mb-4"
                        accept=".pdf,.doc,.docx,.zip,.rar,image/*"
                      />
                    </v-col>

                    <v-col cols="12" md="6">
                      <v-select
                        v-model="form.supervisorId"
                        :items="supervisorOptions"
                        item-title="name"
                        item-value="id"
                        label="Preferred Supervisor"
                        placeholder="Select a supervisor"
                        variant="outlined"
                        :disabled="loading || supervisorOptions.length === 0"
                        :loading="loadingSupervisors"
                        class="mb-4"
                      />
                    </v-col>

                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="form.maxNumber"
                        type="number"
                        min="1"
                        label="Maximum Team Members"
                        placeholder="e.g., 4"
                        variant="outlined"
                        :rules="[rules.required]"
                        :disabled="loading"
                        class="mb-4"
                        required
                      />
                    </v-col>

                    <v-col cols="12">
                      <v-switch
                        v-model="form.isLookingForMembers"
                        color="primary"
                        inset
                        :disabled="loading"
                        label="Looking for additional team members"
                      />
                    </v-col>
                  </v-row>

                  <div class="d-flex justify-end mt-4">
                    <v-btn
                      color="primary"
                      type="submit"
                      size="large"
                      :loading="loading"
                      :disabled="loading"
                    >
                      Submit Request
                    </v-btn>
                  </div>
                </v-form>
              </v-card>

              <!-- Projects Table (shown when projects exist) -->
              <template v-else>
                <div class="d-flex align-center justify-space-between mb-4">
                  <div class="text-h5 text-sm-h4 font-weight-bold pa-0">
                    Projects Review
                  </div>
                  <v-btn
                    color="primary"
                    variant="flat"
                    size="small"
                    prepend-icon="mdi-plus"
                    @click="showCreateForm = true"
                  >
                    New Project
                  </v-btn>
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

                <!-- Filters -->
                <v-card
                  elevation="0"
                  rounded="lg"
                  class="mb-4 pa-3"
                  style="border: 1px solid rgba(0, 0, 0, 0.08);"
                >
                  <v-row dense>
                    <v-col cols="12" sm="4" md="4">
                      <v-text-field
                        v-model="filters.search"
                        label="Search Projects"
                        placeholder="Search by title..."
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
                        v-model="filters.status"
                        :items="statusOptions"
                        label="Status"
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
                    <v-col cols="12" sm="12" md="2" class="d-flex align-center">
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

                <!-- Projects Table -->
                <v-card
                  elevation="0"
                  rounded="lg"
                  class="projects-card"
                  style="border: 1px solid rgba(0, 0, 0, 0.08); overflow: hidden;"
                >
                  <v-data-table
                    :headers="tableHeaders"
                    :items="projects"
                    :loading="loading"
                    :item-value="(item) => item.id"
                    class="projects-table"
                    no-data-text="No projects found"
                    loading-text="Loading projects..."
                  >
                    <template v-slot:item.title="{ item }">
                      <div class="font-weight-medium text-body-1">{{ item.project?.title || '-' }}</div>
                    </template>
                    <template v-slot:item.description="{ item }">
                      <div class="text-body-2 text-medium-emphasis" style="max-width: 350px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                        {{ item.project?.description || '-' }}
                      </div>
                    </template>
                    <template v-slot:item.tools="{ item }">
                      <span class="text-body-2">{{ item.project?.tools || '-' }}</span>
                    </template>
                    <template v-slot:item.supervisor="{ item }">
                      <span class="text-body-2">{{ item.project?.supervisor?.name || '-' }}</span>
                    </template>
                    <template v-slot:item.status="{ item }">
                      <v-chip
                        :color="getStatusColor(item.project?.status)"
                        size="small"
                        variant="flat"
                        rounded="lg"
                        class="text-capitalize"
                      >
                        {{ item.project?.status || '-' }}
                      </v-chip>
                    </template>
                    <template v-slot:item.maxNumber="{ item }">
                      <span class="text-body-2 font-weight-medium">{{ item.maxNumber || '-' }}</span>
                    </template>
                    <template v-slot:item.isLookingForMembers="{ item }">
                      <v-icon
                        :icon="item.isLookingForMembers ? 'mdi-check-circle' : 'mdi-close-circle'"
                        :color="item.isLookingForMembers ? 'success' : 'grey'"
                        size="small"
                      />
                    </template>
                    <template v-slot:item.createdAt="{ item }">
                      <span class="text-body-2">{{ formatDate(item.project?.createdAt || item.createdAt) }}</span>
                    </template>
                    <template v-slot:item.actions="{ item }">
                      <div class="d-flex align-center justify-center ga-2">
                        <v-btn
                          icon="mdi-pencil"
                          size="small"
                          variant="text"
                          color="primary"
                          @click="openEditDialog(item)"
                          :disabled="loading"
                        />
                        <v-btn
                          icon="mdi-delete"
                          size="small"
                          variant="text"
                          color="error"
                          @click="openDeleteDialog(item)"
                          :disabled="loading"
                        />
                      </div>
                    </template>
                  </v-data-table>
                </v-card>

                <!-- Pagination -->
                <div v-if="pagination.total > pagination.perPage" class="d-flex align-center justify-space-between mt-4">
                  <div class="text-body-2 text-medium-emphasis">
                    Showing {{ ((pagination.currentPage - 1) * pagination.perPage) + 1 }} to 
                    {{ Math.min(pagination.currentPage * pagination.perPage, pagination.total) }} 
                    of {{ pagination.total }} projects
                  </div>
                  <v-pagination
                    :model-value="filters.page"
                    :length="Math.ceil(pagination.total / pagination.perPage)"
                    :total-visible="5"
                    rounded="lg"
                    @update:model-value="(val) => { filters.page = val; fetchProjects() }"
                  />
                </div>

                <!-- Delete Confirmation Dialog -->
                <v-dialog
                  v-model="showDeleteDialog"
                  max-width="500"
                  persistent
                >
                  <v-card rounded="xl">
                    <v-card-title class="text-h6 font-weight-bold">
                      Delete Project
                    </v-card-title>
                    <v-card-text>
                      <p class="text-body-1 mb-2">
                        Are you sure you want to delete this project?
                      </p>
                      <v-alert
                        type="warning"
                        variant="tonal"
                        border="start"
                        class="mt-2"
                      >
                        <span class="font-weight-medium">Warning:</span> This action cannot be undone.
                      </v-alert>
                      <div v-if="deletingProject" class="mt-4">
                        <p class="text-body-2 text-medium-emphasis mb-1">Project:</p>
                        <p class="text-body-1 font-weight-medium">
                          {{ deletingProject.project?.title || deletingProject.title || 'N/A' }}
                        </p>
                      </div>
                    </v-card-text>
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn
                        variant="text"
                        @click="showDeleteDialog = false"
                        :disabled="loading"
                      >
                        Cancel
                      </v-btn>
                      <v-btn
                        color="error"
                        variant="flat"
                        @click="handleDelete"
                        :loading="loading"
                        :disabled="loading"
                      >
                        Delete
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>

                <!-- Edit Project Dialog -->
                <v-dialog
                  v-model="showEditForm"
                  max-width="800"
                  scrollable
                >
                  <v-card rounded="xl">
                    <v-card-title class="text-h6 font-weight-bold">
                      Edit Project Proposal
                    </v-card-title>
                    <v-card-text>
                      <v-alert
                        type="info"
                        variant="tonal"
                        border="start"
                        color="primary"
                        class="mb-4"
                      >
                        <div class="d-flex flex-column">
                          <span class="font-weight-medium mb-1">Important Information</span>
                          <span class="text-body-2 text-medium-emphasis">
                            Only one project can be accepted per team. Please ensure your submission is final before requesting review.
                          </span>
                        </div>
                      </v-alert>

                      <v-card-subtitle class="text-body-1 mb-4 pa-0 text-medium-emphasis">
                        Project Details
                      </v-card-subtitle>

                      <v-form ref="editFormRef" @submit.prevent="handleUpdate">
                        <v-row>
                          <v-col cols="12">
                            <v-text-field
                              v-model="form.title"
                              label="Project Title"
                              placeholder="e.g., AI-Powered Study Assistant"
                              variant="outlined"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-textarea
                              v-model="form.description"
                              label="Project Description"
                              placeholder="Provide a detailed overview of your project, including its objectives, methodology, and expected outcomes."
                              variant="outlined"
                              rows="5"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-text-field
                              v-model="form.tools"
                              label="Required Tools & Technologies"
                              placeholder="e.g., React, Python, TensorFlow (comma-separated)"
                              variant="outlined"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-file-input
                              v-model="form.files"
                              label="Supporting Documents"
                              prepend-icon="mdi-paperclip"
                              variant="outlined"
                              multiple
                              show-size
                              :disabled="loading"
                              accept=".pdf,.doc,.docx,.zip,.rar,image/*"
                            />
                            <p class="text-caption text-medium-emphasis mt-1">
                              Leave empty to keep existing files, or upload new files to replace them.
                            </p>
                          </v-col>

                          <v-col cols="12" md="6">
                            <v-select
                              v-model="form.supervisorId"
                              :items="supervisorOptions"
                              item-title="name"
                              item-value="id"
                              label="Preferred Supervisor"
                              placeholder="Select a supervisor"
                              variant="outlined"
                              :disabled="loading"
                            />
                          </v-col>

                          <v-col cols="12" md="6">
                            <v-text-field
                              v-model="form.maxNumber"
                              type="number"
                              min="1"
                              label="Maximum Team Members"
                              placeholder="e.g., 4"
                              variant="outlined"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-switch
                              v-model="form.isLookingForMembers"
                              color="primary"
                              inset
                              :disabled="loading"
                              label="Looking for additional team members"
                            />
                          </v-col>
                        </v-row>
                      </v-form>
                    </v-card-text>
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn
                        variant="text"
                        @click="closeEditDialog"
                        :disabled="loading"
                      >
                        Cancel
                      </v-btn>
                      <v-btn
                        color="primary"
                        variant="flat"
                        @click="handleUpdate"
                        :loading="loading"
                        :disabled="loading"
                      >
                        Update Project
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>

                <!-- Create Project Dialog -->
                <v-dialog
                  v-model="showCreateForm"
                  max-width="800"
                  scrollable
                >
                      <v-card rounded="xl">
                    <v-card-title class="text-h6 font-weight-bold">
                      Submit New Project Proposal
                    </v-card-title>
                    <v-card-text>
                      <!-- Important Info Alert -->
                      <v-alert
                        type="info"
                        variant="tonal"
                        border="start"
                        color="primary"
                        class="mb-4"
                      >
                        <div class="d-flex flex-column">
                          <span class="font-weight-medium mb-1">Important Information</span>
                          <span class="text-body-2 text-medium-emphasis">
                            Only one project can be accepted per team. Please ensure your submission is final before requesting review.
                          </span>
                        </div>
                      </v-alert>

                      <!-- Project Details -->
                      <v-card-subtitle class="text-body-1 mb-4 pa-0 text-medium-emphasis">
                        Project Details
                      </v-card-subtitle>

                      <v-form ref="formRef" @submit.prevent="handleSubmit">
                        <v-row>
                          <v-col cols="12">
                            <v-text-field
                              v-model="form.title"
                              label="Project Title"
                              placeholder="e.g., AI-Powered Study Assistant"
                              variant="outlined"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-textarea
                              v-model="form.description"
                              label="Project Description"
                              placeholder="Provide a detailed overview of your project, including its objectives, methodology, and expected outcomes."
                              variant="outlined"
                              rows="5"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-text-field
                              v-model="form.tools"
                              label="Required Tools & Technologies"
                              placeholder="e.g., React, Python, TensorFlow (comma-separated)"
                              variant="outlined"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-file-input
                              v-model="form.files"
                              label="Supporting Documents"
                              prepend-icon="mdi-paperclip"
                              variant="outlined"
                              multiple
                              show-size
                              :disabled="loading"
                              accept=".pdf,.doc,.docx,.zip,.rar,image/*"
                            />
                          </v-col>

                          <v-col cols="12" md="6">
                            <v-select
                              v-model="form.supervisorId"
                              :items="supervisorOptions"
                              item-title="name"
                              item-value="id"
                              label="Preferred Supervisor"
                              placeholder="Select a supervisor"
                              variant="outlined"
                              :disabled="loading"
                            />
                          </v-col>

                          <v-col cols="12" md="6">
                            <v-text-field
                              v-model="form.maxNumber"
                              type="number"
                              min="1"
                              label="Maximum Team Members"
                              placeholder="e.g., 4"
                              variant="outlined"
                              :rules="[rules.required]"
                              :disabled="loading"
                              required
                            />
                          </v-col>

                          <v-col cols="12">
                            <v-switch
                              v-model="form.isLookingForMembers"
                              color="primary"
                              inset
                              :disabled="loading"
                              label="Looking for additional team members"
                            />
                          </v-col>
                        </v-row>
                      </v-form>
                    </v-card-text>
                    <v-card-actions>
                      <v-spacer></v-spacer>
                      <v-btn
                        variant="text"
                        @click="showCreateForm = false"
                        :disabled="loading"
                      >
                        Cancel
                      </v-btn>
                      <v-btn
                        color="primary"
                        variant="flat"
                        @click="handleSubmit"
                        :loading="loading"
                        :disabled="loading"
                      >
                        Submit Request
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-dialog>
              </template>
            </v-col>
          </v-row>
        </v-container>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useStore } from 'vuex'
import { useDisplay } from 'vuetify'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'

const store = useStore()
const { mobile } = useDisplay()
const sidebarRef = ref(null)
const formRef = ref(null)
const editFormRef = ref(null)
const showCreateForm = ref(false)
const showEditForm = ref(false)
const showDeleteDialog = ref(false)
const editingProject = ref(null)
const deletingProject = ref(null)

const form = reactive({
  title: '',
  description: '',
  tools: '',
  supervisorId: null,
  isLookingForMembers: false,
  maxNumber: '',
  files: []
})

const filters = reactive({
  search: '',
  status: '',
  perPage: 10,
  page: 1
})

const rules = {
  required: (value) => !!value || 'This field is required'
}

const loading = computed(() => store.getters['projects/loading'])
const error = computed(() => store.getters['projects/error'])
const successMessage = computed(() => store.getters['projects/successMessage'])
const projects = computed(() => store.getters['projects/projects'])
const pagination = computed(() => store.getters['projects/pagination'])

// Static supervisors list for now
const supervisorOptions = [
  { id: 1, name: 'Dr. Ahmed Ali' },
  { id: 2, name: 'Dr. Sara Ibrahim' },
  { id: 3, name: 'Eng. Mostafa Fares' }
]

const statusOptions = [
  { title: 'Open', value: 'open' },
  { title: 'Pending', value: 'pending' },
  { title: 'Approved', value: 'approved' },
  { title: 'Rejected', value: 'rejected' }
]

const perPageOptions = [
  { title: '10', value: 10 },
  { title: '25', value: 25 },
  { title: '50', value: 50 },
  { title: '100', value: 100 }
]

const tableHeaders = [
  { title: 'Title', key: 'title', sortable: true },
  { title: 'Description', key: 'description', sortable: false },
  { title: 'Tools', key: 'tools', sortable: false },
  { title: 'Supervisor', key: 'supervisor', sortable: false },
  { title: 'Status', key: 'status', sortable: true },
  { title: 'Max Members', key: 'maxNumber', sortable: false },
  { title: 'Looking', key: 'isLookingForMembers', sortable: false },
  { title: 'Created', key: 'createdAt', sortable: true },
  { title: 'Actions', key: 'actions', sortable: false, align: 'center', width: '120px' }
]

const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.drawer = !sidebarRef.value.drawer
  }
}

const clearFeedback = () => {
  store.dispatch('projects/clearFeedback')
}

const resetForm = () => {
  form.title = ''
  form.description = ''
  form.tools = ''
  form.supervisorId = null
  form.isLookingForMembers = false
  form.maxNumber = ''
  form.files = []
}

const openEditDialog = (item) => {
  editingProject.value = item
  const project = item.project || item
  
  form.title = project.title || ''
  form.description = project.description || ''
  form.tools = project.tools || ''
  form.supervisorId = project.supervisorId || project.supervisor?.id || null
  form.isLookingForMembers = item.isLookingForMembers ?? false
  form.maxNumber = item.maxNumber || project.maxNumber || ''
  form.files = []
  
  showEditForm.value = true
}

const closeEditDialog = () => {
  showEditForm.value = false
  editingProject.value = null
  resetForm()
  if (editFormRef.value) {
    editFormRef.value.resetValidation()
  }
}

const openDeleteDialog = (item) => {
  deletingProject.value = item
  showDeleteDialog.value = true
}

const getStatusColor = (status) => {
  const statusLower = status?.toLowerCase() || ''
  if (statusLower === 'approved') return 'success' // #4CAF50
  if (statusLower === 'rejected') return 'error' // #FF2C2C
  if (statusLower === 'pending') return 'secondary' // #FF9800
  if (statusLower === 'open') return 'primary' // #2196F3
  return 'grey'
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  } catch {
    return dateString
  }
}

const fetchProjects = async () => {
  const filterParams = {}
  if (filters.status) filterParams.status = filters.status
  if (filters.search) filterParams.search = filters.search
  filterParams.perPage = filters.perPage
  filterParams.page = filters.page
  
  await store.dispatch('projects/fetchProjects', filterParams)
}

const handleFilterChange = () => {
  filters.page = 1
  fetchProjects()
}

const handlePageChange = () => {
  fetchProjects()
}

const resetFilters = () => {
  filters.search = ''
  filters.status = ''
  filters.perPage = 10
  filters.page = 1
  fetchProjects()
}

const handleSubmit = async () => {
  if (!formRef.value) return

  const { valid } = await formRef.value.validate()
  if (!valid) return

  const formData = new FormData()
  formData.append('title', form.title)
  formData.append('description', form.description)
  formData.append('tools', form.tools)

  if (form.supervisorId) {
    formData.append('supervisorId', String(form.supervisorId))
  }

  formData.append('isLookingForMembers', form.isLookingForMembers ? '1' : '0')
  formData.append('maxNumber', String(form.maxNumber))

  if (Array.isArray(form.files)) {
    form.files.forEach((file, index) => {
      if (file) {
        formData.append(`files[${index}]`, file)
      }
    })
  } else if (form.files) {
    formData.append('files[0]', form.files)
  }

  const result = await store.dispatch('projects/createProject', formData)

  if (result.success) {
    resetForm()
    showCreateForm.value = false
    await fetchProjects()
  }
}

const handleUpdate = async () => {
  if (!editFormRef.value || !editingProject.value) return

  const { valid } = await editFormRef.value.validate()
  if (!valid) return

  const projectId = editingProject.value.project?.id || editingProject.value.id
  if (!projectId) {
    store.dispatch('projects/clearFeedback')
    store.commit('projects/SET_ERROR', 'Project ID not found')
    return
  }

  const formData = new FormData()
  formData.append('title', form.title)
  formData.append('description', form.description)
  formData.append('tools', form.tools)

  if (form.supervisorId) {
    formData.append('supervisorId', String(form.supervisorId))
  }

  formData.append('isLookingForMembers', form.isLookingForMembers ? '1' : '0')
  formData.append('maxNumber', String(form.maxNumber))

  if (Array.isArray(form.files) && form.files.length > 0) {
    form.files.forEach((file, index) => {
      if (file) {
        formData.append(`files[${index}]`, file)
      }
    })
  } else if (form.files && !Array.isArray(form.files)) {
    formData.append('files[0]', form.files)
  }

  const result = await store.dispatch('projects/updateProject', {
    id: projectId,
    formData
  })

  if (result.success) {
    closeEditDialog()
    await fetchProjects()
  }
}

const handleDelete = async () => {
  if (!deletingProject.value) return

  const projectId = deletingProject.value.project?.id || deletingProject.value.id
  if (!projectId) {
    store.dispatch('projects/clearFeedback')
    store.commit('projects/SET_ERROR', 'Project ID not found')
    showDeleteDialog.value = false
    return
  }

  const result = await store.dispatch('projects/deleteProject', projectId)

  if (result.success) {
    showDeleteDialog.value = false
    deletingProject.value = null
    await fetchProjects()
  }
}

// Watch for dialog close to reset form
watch(showCreateForm, (newVal) => {
  if (!newVal) {
    resetForm()
    if (formRef.value) {
      formRef.value.resetValidation()
    }
  }
})

watch(showEditForm, (newVal) => {
  if (!newVal) {
    closeEditDialog()
  }
})

watch(showDeleteDialog, (newVal) => {
  if (!newVal) {
    deletingProject.value = null
  }
})

onMounted(() => {
  fetchProjects()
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

/* Ensure content doesn't overlap with permanent sidebar on desktop */
@media (min-width: 960px) {
  .dashboard-layout {
    position: relative;
  }
  
  .main-content {
    margin-left: 0;
  }
  
  /* When sidebar is permanent, it should push content automatically */
  /* But if there's overlap, ensure proper spacing */
  .content-wrapper {
    width: 100%;
  }
}

.content-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  min-height: 0;
}

.projects-card {
  background-color: #fff;
}

.projects-table :deep(.v-data-table) {
  background-color: #fff;
}

.projects-table :deep(.v-data-table__thead) {
  background-color: #fff;
}

.projects-table :deep(.v-data-table__thead th) {
  background-color: #fff !important;
  border-bottom: 2px solid rgba(0, 0, 0, 0.08);
  font-weight: 600;
  color: rgba(0, 0, 0, 0.87);
  padding: 16px 24px;
}

.projects-table :deep(.v-data-table__tbody tr) {
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  transition: background-color 0.2s ease;
}

.projects-table :deep(.v-data-table__tbody tr:hover) {
  background-color: rgba(99, 102, 241, 0.04);
}

.projects-table :deep(.v-data-table__tbody td) {
  padding: 16px 24px;
}

.projects-table :deep(.v-data-table__wrapper) {
  border-radius: 8px;
  overflow: hidden;
}

@media (max-width: 960px) {
  .main-content {
    width: 100%;
  }
}
</style>


