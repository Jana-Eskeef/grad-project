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
              
              <!-- Case 1: Loading State -->
              <v-card
                v-if="loading"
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
                    Loading team data...
                  </p>
                </div>
              </v-card>

              <!-- Case 2: User HAS a team -->
              <template v-else-if="team">
                <div class="d-flex align-center justify-space-between mb-4">
                  <div class="text-h5 text-sm-h4 font-weight-bold pa-0">
                    My Team
                  </div>
                  <div v-if="isLeader" class="d-flex">
                    <v-btn
                      icon="mdi-pencil"
                      size="small"
                      variant="text"
                      color="primary"
                      class="mr-1"
                      @click="openEditDialog"
                    ></v-btn>
                    <v-btn
                      icon="mdi-delete"
                      size="small"
                      variant="text"
                      color="error"
                      @click="openDeleteDialog"
                    ></v-btn>
                  </div>
                </div>

                <v-card
                  elevation="0"
                  rounded="lg"
                  class="pa-4 pa-sm-6"
                  style="border: 1px solid rgba(0, 0, 0, 0.08);"
                >
                  <!-- Team Name and Description -->
                  <div class="mb-6">
                    <h2 class="text-h6 font-weight-bold mb-2">{{ team.name }}</h2>
                    <p class="text-body-2 text-medium-emphasis mb-0">
                      {{ teamDescription }}
                    </p>
                  </div>

                  <!-- Team Capacity -->
                  <div class="mb-6">
                    <h3 class="text-subtitle-1 font-weight-bold mb-3">Team Capacity</h3>
                    <div class="d-flex align-center">
                      <v-progress-linear
                        :model-value="capacityPercentage"
                        color="primary"
                        height="8"
                        rounded
                        class="flex-grow-1 mr-3"
                      ></v-progress-linear>
                      <span class="text-body-2 font-weight-medium">{{ currentMembers }}/8 Members</span>
                    </div>
                  </div>

                  <!-- Team Members -->
                  <div>
                    <div class="d-flex align-center justify-space-between mb-4">
                      <h3 class="text-subtitle-1 font-weight-bold mb-0">Team Members</h3>
                      <v-btn
                        v-if="isLeader && remainingSpace > 0"
                        color="primary"
                        variant="flat"
                        size="small"
                        prepend-icon="mdi-account-plus"
                        @click="openInviteDialog"
                      >
                        Invite Members
                      </v-btn>
                    </div>
                    
                    <!-- Leader -->
                    <v-card
                      v-if="team.leader"
                      elevation="0"
                      rounded="lg"
                      class="mb-3 pa-3"
                      style="border: 1px solid rgba(0, 0, 0, 0.08); background-color: #fafafa;"
                    >
                      <div class="d-flex align-center">
                        <v-avatar
                          size="48"
                          class="mr-3"
                        >
                          <v-img
                            v-if="team.leader.avatar?.url"
                            :src="team.leader.avatar.url"
                            :alt="team.leader.name"
                          ></v-img>
                          <v-icon v-else size="24">mdi-account</v-icon>
                        </v-avatar>
                        <div class="flex-grow-1">
                          <div class="text-body-1 font-weight-bold">{{ team.leader.name }}</div>
                          <div class="text-body-2 text-medium-emphasis">
                            {{ getMemberRole(team.leader) }}
                          </div>
                        </div>
                        <v-chip
                          color="primary"
                          size="small"
                          class="text-white"
                        >
                          Leader
                        </v-chip>
                      </div>
                    </v-card>

                    <!-- Members -->
                    <v-card
                      v-for="member in filteredMembers"
                      :key="member.id"
                      elevation="0"
                      rounded="lg"
                      class="mb-3 pa-3"
                      style="border: 1px solid rgba(0, 0, 0, 0.08); background-color: #fafafa;"
                    >
                      <div class="d-flex align-center">
                        <v-avatar
                          size="48"
                          class="mr-3"
                        >
                          <v-img
                            v-if="member.avatar?.url"
                            :src="member.avatar.url"
                            :alt="member.name"
                          ></v-img>
                          <v-icon v-else size="24">mdi-account</v-icon>
                        </v-avatar>
                        <div class="flex-grow-1">
                          <div class="text-body-1 font-weight-bold">{{ member.name }}</div>
                          <div class="text-body-2 text-medium-emphasis">
                            {{ getMemberRole(member) }}
                          </div>
                        </div>
                        <v-btn
                          v-if="isLeader"
                          icon="mdi-account-remove"
                          variant="text"
                          color="error"
                          size="small"
                          @click="openRemoveMemberDialog(member)"
                        ></v-btn>
                      </div>
                    </v-card>

                    <!-- Pending Join Requests -->
                    <template v-if="isLeader && joinRequests.length > 0">
                      <div class="d-flex align-center justify-space-between mt-6 mb-4">
                        <h3 class="text-subtitle-1 font-weight-bold mb-0">Pending Requests</h3>
                      </div>

                      <v-card
                        v-for="request in joinRequests"
                        :key="request.id"
                        elevation="0"
                        rounded="lg"
                        class="mb-3 pa-3"
                        style="border: 1px solid rgba(0, 0, 0, 0.08); background-color: #fafafa;"
                      >
                        <div class="d-flex align-center">
                          <v-avatar
                            size="48"
                            class="mr-3"
                          >
                            <v-img
                              v-if="request.user?.avatar?.url"
                              :src="request.user.avatar.url"
                              :alt="request.user.name"
                            ></v-img>
                            <v-icon v-else size="24">mdi-account</v-icon>
                          </v-avatar>
                          <div class="flex-grow-1">
                            <div class="text-body-1 font-weight-bold">{{ request.user?.name || 'Unknown User' }}</div>
                            <div class="text-body-2 text-medium-emphasis">
                              {{ getMemberRole(request.user) }}
                            </div>
                          </div>
                          <div class="d-flex align-center request-actions">
                            <v-btn
                              color="primary"
                              variant="flat"
                              size="small"
                              prepend-icon="mdi-account-plus"
                              :loading="processingRequestId === request.id && acceptingRequest"
                              :disabled="processingRequestId === request.id"
                              @click="handleAcceptRequest(request.id)"
                              class="accept-btn mr-2"
                            >
                              Accept
                            </v-btn>
                            <v-btn
                              color="error"
                              variant="outlined"
                              size="small"
                              prepend-icon="mdi-account-remove"
                              :loading="processingRequestId === request.id && rejectingRequest"
                              :disabled="processingRequestId === request.id"
                              @click="handleRejectRequest(request.id)"
                              class="reject-btn"
                            >
                              Reject
                            </v-btn>
                          </div>
                        </div>
                      </v-card>
                    </template>

                    <!-- Pending Invitations -->
                    <template v-if="invitations.length > 0">
                      <div class="d-flex align-center justify-space-between mt-6 mb-4">
                        <h3 class="text-subtitle-1 font-weight-bold mb-0">Pending Invitations</h3>
                        <v-chip
                          size="x-small"
                          color="primary"
                          variant="tonal"
                        >
                          {{ invitations.length }} Pending
                        </v-chip>
                      </div>

                      <v-card
                        v-for="invite in invitations"
                        :key="invite.id"
                        elevation="0"
                        rounded="lg"
                        class="mb-3 pa-3"
                        style="border: 1px solid rgba(0, 0, 0, 0.08); border-left: 4px solid #6366F1; background-color: #fafafa;"
                      >
                        <div class="d-flex align-center">
                          <v-avatar
                            size="40"
                            class="mr-3"
                            color="primary"
                          >
                            <v-icon color="primary" size="20">mdi-email-outline</v-icon>
                          </v-avatar>
                          <div class="flex-grow-1">
                            <div class="text-body-2 font-weight-bold">{{ invite.email }}</div>
                            <div class="text-caption text-medium-emphasis">
                              Sent {{ invite.createdAt }} • Expires {{ invite.expiresAt }}
                            </div>
                          </div>
                          <v-chip
                            size="x-small"
                            color="primary"
                            class="text-capitalize"
                          >
                            {{ invite.status }}
                          </v-chip>
                        </div>
                      </v-card>
                    </template>
                  </div>
                </v-card>
              </template>

              <!-- Case 3: User DOES NOT have a team (Show Create Team Form) -->
              <template v-else>
                <div class="form-content">
                  <h1 class="form-title">
                    Create Team
                  </h1>
                  <p class="form-subtitle">
                    You don't have a team yet. Create one to start collaborating.
                  </p>

                  <v-alert
                    v-if="error"
                    type="error"
                    variant="tonal"
                    class="error-alert"
                    closable
                    @click:close="clearError"
                  >
                    {{ error }}
                  </v-alert>

                  <v-form ref="createFormRef" @submit.prevent="handleCreateTeam" class="create-team-form">
                    <v-text-field
                      v-model="newTeamName"
                      label="Team Name"
                      variant="outlined"
                      density="comfortable"
                      class="team-name-field"
                      :rules="[rules.required]"
                      :disabled="loading"
                      required
                      autofocus
                      hide-details="auto"
                    />

                    <v-btn
                      type="submit"
                      color="primary"
                      size="default"
                      block
                      :loading="loading"
                      :disabled="loading"
                      class="submit-btn"
                    >
                      Create Team
                    </v-btn>
                  </v-form>
                </div>
              </template>

            </v-col>
          </v-row>
        </v-container>
      </div>
    </div>

    <!-- Edit Team Dialog -->
    <v-dialog v-model="editDialog" max-width="500" persistent>
      <v-card rounded="lg">
        <v-card-title class="text-h6 font-weight-bold">
          Edit Team
        </v-card-title>
        <v-card-text>
          <v-text-field
            v-model="editTeamName"
            label="Team Name"
            variant="outlined"
            :rules="[rules.required]"
            autofocus
            class="mt-4"
          ></v-text-field>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="closeEditDialog"
            :disabled="updating"
          >
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            @click="handleUpdateTeam"
            :loading="updating"
          >
            Save
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Team Confirmation Dialog -->
    <v-dialog v-model="deleteDialog" max-width="500" persistent>
      <v-card rounded="lg">
        <v-card-title class="text-h6 font-weight-bold">
          Delete Team
        </v-card-title>
        <v-card-text>
          <p class="text-body-1 mb-0">
            Are you sure you want to delete this team? This action cannot be undone.
          </p>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="closeDeleteDialog"
            :disabled="deleting"
          >
            Cancel
          </v-btn>
          <v-btn
            color="error"
            variant="flat"
            @click="handleDeleteTeam"
            :loading="deleting"
          >
            Delete
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Remove Member Dialog -->
    <v-dialog v-model="removeMemberDialog" max-width="500" persistent>
      <v-card rounded="lg">
        <v-card-title class="text-h6 font-weight-bold">
          Remove Team Member
        </v-card-title>
        <v-card-text>
          <p class="text-body-1 mb-0">
            Are you sure you want to remove <strong>{{ selectedMember?.name }}</strong> from this team? This action cannot be undone.
          </p>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="closeRemoveMemberDialog"
            :disabled="removingMember"
          >
            Cancel
          </v-btn>
          <v-btn
            color="error"
            variant="flat"
            @click="handleRemoveMember"
            :loading="removingMember"
          >
            Remove
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Invite Members Dialog -->
    <v-dialog v-model="inviteDialog" max-width="600" persistent>
      <v-card rounded="lg">
        <v-card-title class="text-h6 font-weight-bold">
          Invite Team Members
        </v-card-title>
        <v-card-subtitle class="pb-2">
          You can invite up to {{ remainingSpace }} more member{{ remainingSpace !== 1 ? 's' : '' }}
        </v-card-subtitle>
        <v-card-text>
          <v-alert
            v-if="inviteError"
            type="error"
            variant="tonal"
            class="mb-4"
            closable
            @click:close="inviteError = null"
          >
            {{ inviteError }}
          </v-alert>

          <v-alert
            v-if="inviteSuccess"
            type="success"
            variant="tonal"
            class="mb-4"
          >
            Invitations sent successfully!
          </v-alert>

          <v-form ref="inviteForm" @submit.prevent="handleInviteMembers">
            <div
              v-for="(email, index) in inviteEmails"
              :key="index"
              class="d-flex align-center mb-3"
            >
              <v-text-field
                v-model="inviteEmails[index]"
                :label="`Email ${index + 1}`"
                type="email"
                variant="outlined"
                density="comfortable"
                :rules="[rules.email]"
                prepend-inner-icon="mdi-email-outline"
                class="flex-grow-1 mr-2"
                :disabled="inviting"
                @blur="validateEmailField(index)"
              ></v-text-field>
              <v-btn
                v-if="inviteEmails.length > 1"
                icon="mdi-close"
                variant="text"
                color="error"
                size="small"
                :disabled="inviting"
                @click="removeEmailField(index)"
              ></v-btn>
            </div>

            <v-btn
              v-if="inviteEmails.length < remainingSpace"
              variant="outlined"
              color="primary"
              prepend-icon="mdi-plus"
              size="small"
              :disabled="inviting || inviteEmails.length >= remainingSpace"
              @click="addEmailField"
            >
              Add Another Email
            </v-btn>

            <div v-if="inviteEmails.length === 0" class="text-body-2 text-medium-emphasis mt-2">
              Click "Add Another Email" to start adding email addresses.
            </div>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="closeInviteDialog"
            :disabled="inviting"
          >
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            @click="handleInviteMembers"
            :loading="inviting"
            :disabled="inviteEmails.length === 0 || !hasValidEmails"
          >
            Send Invitations
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import Sidebar from '@/components/Sidebar.vue'
import Topbar from '@/components/Topbar.vue'

const store = useStore()
const router = useRouter()
const sidebarRef = ref(null)
let errorTimeout = null
let inviteErrorTimeout = null

// Dialog states
const editDialog = ref(false)
const deleteDialog = ref(false)
const inviteDialog = ref(false)
const removeMemberDialog = ref(false)

// Form states
const editTeamName = ref('')
const newTeamName = ref('')
const createFormRef = ref(null)
const inviteForm = ref(null)

// Loading states
const updating = ref(false)
const deleting = ref(false)
const inviting = ref(false)
const removingMember = ref(false)
const acceptingRequest = ref(false)
const rejectingRequest = ref(false)
const processingRequestId = ref(null)

// Invite states
const inviteEmails = ref([''])
const inviteError = ref(null)
const inviteSuccess = ref(false)
const selectedMember = ref(null)

// Store data
const team = computed(() => store.getters['team/team'])
const invitations = computed(() => store.getters['team/invitations'])
const joinRequests = computed(() => store.getters['team/joinRequests'])
const loading = computed(() => store.getters['team/loading'])
const error = computed(() => store.getters['team/error'])
const currentUser = computed(() => store.getters['auth/user'])

// Computed properties
const isLeader = computed(() => {
  if (!team.value || !currentUser.value) return false
  return team.value.leader?.email === currentUser.value.email
})

const filteredMembers = computed(() => {
  if (!team.value || !team.value.members) return []
  if (!team.value.leader) return team.value.members
  return team.value.members.filter(member => member.id !== team.value.leader.id)
})

const currentMembers = computed(() => {
  if (!team.value) return 0
  const leaderCount = team.value.leader ? 1 : 0
  const membersCount = filteredMembers.value.length
  return leaderCount + membersCount
})

const totalOccupiedSpace = computed(() => {
  return currentMembers.value + invitations.value.length
})

const capacityPercentage = computed(() => {
  return (totalOccupiedSpace.value / 8) * 100
})

const remainingSpace = computed(() => {
  return Math.max(0, 8 - totalOccupiedSpace.value)
})

const hasValidEmails = computed(() => {
  if (inviteEmails.value.length === 0) return false
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return inviteEmails.value.every(email => email.trim() && emailPattern.test(email.trim()))
})

const teamDescription = computed(() => {
  if (!team.value) return ''
  return `A collaborative team working together on innovative projects.`
})

const rules = {
  required: (value) => !!value || 'Field is required',
  email: (value) => {
    if (!value) return true
    const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(value) || 'Invalid email address'
  }
}

// Methods
const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.drawer = !sidebarRef.value.drawer
  }
}

const clearError = () => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
    errorTimeout = null
  }
  store.dispatch('team/clearError')
}

watch(error, (newError) => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
  }
  
  if (newError) {
    errorTimeout = setTimeout(() => {
      clearError()
    }, 5000)
  }
})

watch(inviteError, (newError) => {
  if (inviteErrorTimeout) {
    clearTimeout(inviteErrorTimeout)
  }
  
  if (newError) {
    inviteErrorTimeout = setTimeout(() => {
      inviteError.value = null
    }, 5000)
  }
})

const getMemberRole = (member) => {
  if (!member) return 'Team Member'
  if (member.studentDetailes?.skills) {
    return `${member.studentDetailes.skills} Developer`
  }
  return 'Team Member'
}

// Create Team Logic
const handleCreateTeam = async () => {
  const { valid } = await createFormRef.value.validate()
  if (!valid) return

  const result = await store.dispatch('team/createTeam', {
    name: newTeamName.value
  })

  if (result.success) {
    newTeamName.value = ''
    await store.dispatch('team/fetchMyTeam')
  }
}

// Edit Team Logic
const openEditDialog = () => {
  if (team.value) {
    editTeamName.value = team.value.name
    editDialog.value = true
  }
}

const closeEditDialog = () => {
  editDialog.value = false
  editTeamName.value = ''
}

const handleUpdateTeam = async () => {
  if (!team.value || !editTeamName.value.trim()) return

  updating.value = true
  const result = await store.dispatch('team/updateTeam', {
    id: team.value.id,
    name: editTeamName.value.trim()
  })

  updating.value = false

  if (result.success) {
    closeEditDialog()
  }
}

// Delete Team Logic
const openDeleteDialog = () => {
  deleteDialog.value = true
}

const closeDeleteDialog = () => {
  deleteDialog.value = false
}

const handleDeleteTeam = async () => {
  if (!team.value) return

  deleting.value = true
  const result = await store.dispatch('team/deleteTeam', team.value.id)

  deleting.value = false

  if (result.success) {
    closeDeleteDialog()
  }
}

// Member Removal Logic
const openRemoveMemberDialog = (member) => {
  selectedMember.value = member
  removeMemberDialog.value = true
}

const closeRemoveMemberDialog = () => {
  removeMemberDialog.value = false
  selectedMember.value = null
}

const handleRemoveMember = async () => {
  if (!team.value || !selectedMember.value) return

  removingMember.value = true

  const result = await store.dispatch('team/removeMember', {
    teamId: team.value.id,
    memberId: selectedMember.value.id
  })

  removingMember.value = false

  if (result.success) {
    closeRemoveMemberDialog()
    await store.dispatch('team/fetchMyTeam')
  }
}

// Invitation Logic
const openInviteDialog = () => {
  inviteEmails.value = ['']
  inviteError.value = null
  inviteSuccess.value = false
  inviteDialog.value = true
}

const closeInviteDialog = () => {
  inviteDialog.value = false
  inviteEmails.value = ['']
  inviteError.value = null
  inviteSuccess.value = false
}

const addEmailField = () => {
  if (inviteEmails.value.length < remainingSpace.value) {
    inviteEmails.value.push('')
  }
}

const removeEmailField = (index) => {
  if (inviteEmails.value.length > 1) {
    inviteEmails.value.splice(index, 1)
  }
}

const validateEmailField = (index) => {
  if (inviteForm.value) {
    inviteForm.value.validate()
  }
}

const handleInviteMembers = async () => {
  if (!team.value || inviteEmails.value.length === 0) return

  const { valid } = await inviteForm.value.validate()
  if (!valid) return

  const validEmails = inviteEmails.value
    .map(email => email.trim())
    .filter(email => email)

  if (validEmails.length === 0) {
    inviteError.value = 'Please enter at least one valid email address.'
    return
  }

  if (validEmails.length > remainingSpace.value) {
    inviteError.value = `You can only invite ${remainingSpace.value} more member${remainingSpace.value !== 1 ? 's' : ''}.`
    return
  }

  inviting.value = true
  inviteError.value = null
  inviteSuccess.value = false

  const result = await store.dispatch('team/inviteMembers', {
    teamId: team.value.id,
    emails: validEmails
  })

  inviting.value = false

  if (result.success) {
    inviteSuccess.value = true
    setTimeout(async () => {
      await store.dispatch('team/fetchMyTeam')
      closeInviteDialog()
    }, 1500)
  } else {
    inviteError.value = result.error || 'Failed to send invitations. Please try again.'
  }
}

// Join Request Handlers
const handleAcceptRequest = async (requestId) => {
  if (!requestId) return

  processingRequestId.value = requestId
  acceptingRequest.value = true

  const result = await store.dispatch('team/acceptJoinRequest', requestId)

  acceptingRequest.value = false
  processingRequestId.value = null

  if (!result.success) {
    // Error handling can be added here if needed
    console.error('Failed to accept request:', result.error)
  }
}

const handleRejectRequest = async (requestId) => {
  if (!requestId) return

  processingRequestId.value = requestId
  rejectingRequest.value = true

  const result = await store.dispatch('team/rejectJoinRequest', requestId)

  rejectingRequest.value = false
  processingRequestId.value = null

  if (!result.success) {
    // Error handling can be added here if needed
    console.error('Failed to reject request:', result.error)
  }
}

onMounted(async () => {
  await store.dispatch('team/fetchMyTeam')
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

.content-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  min-height: 0;
}

.form-content {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.form-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 4px;
  color: #000;
  text-align: left;
}

.form-subtitle {
  font-size: 12px;
  color: #666;
  margin-bottom: 40px;
  text-align: left;
}

.error-alert {
  margin-bottom: 32px;
  width: 100%;
}

.create-team-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.team-name-field {
  font-size: 11px;
}

.team-name-field :deep(.v-field__input) {
  font-size: 11px;
}

.team-name-field :deep(.v-label) {
  font-size: 11px;
}

.submit-btn {
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 960px) {
  .main-content {
    width: 100%;
  }

  .form-title {
    font-size: 18px;
    font-weight: bold;
  }

  .form-subtitle {
    font-size: 11px;
    margin-bottom: 32px;
  }

  .error-alert {
    margin-bottom: 24px;
  }

  .create-team-form {
    gap: 20px;
  }
}

.request-actions {
  gap: 8px;
}

.accept-btn {
  background-color: #6366F1 !important;
  color: white !important;
}

.accept-btn :deep(.v-btn__prepend) {
  color: white !important;
}

.reject-btn {
  border-color: #ef4444 !important;
  color: #ef4444 !important;
  background-color: white !important;
}

.reject-btn :deep(.v-btn__prepend) {
  color: #ef4444 !important;
}
</style>
