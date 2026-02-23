<template>
  <div class="accept-invitation-page d-flex align-center justify-center fill-height">
    <v-dialog v-model="dialog" max-width="500" persistent>
      <v-card rounded="lg" class="pa-4">
        <v-card-title class="text-h5 font-weight-bold text-center">
          Team Invitation
        </v-card-title>
        
        <v-card-text class="text-center py-6">
          <v-avatar color="primary" size="64" class="mb-4">
            <v-icon color="white" size="32">mdi-account-group-outline</v-icon>
          </v-avatar>
          <p class="text-body-1 mb-0">
            You have been invited to join a team. Would you like to accept the invitation?
          </p>
          
          <v-alert
            v-if="error"
            type="error"
            variant="tonal"
            class="mt-4 text-left"
            closable
            @click:close="error = null"
          >
            {{ error }}
          </v-alert>
          
          <v-alert
            v-if="success"
            type="success"
            variant="tonal"
            class="mt-4 text-left"
          >
            Invitation accepted successfully! Redirecting...
          </v-alert>
        </v-card-text>

        <v-card-actions class="justify-center pb-4">
          <v-btn
            variant="text"
            color="grey-darken-1"
            class="px-6"
            :disabled="loading || success"
            @click="handleCancel"
          >
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            class="px-8"
            :loading="loading"
            :disabled="loading || success || !token"
            @click="handleAccept"
          >
            Accept
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import apiClient from '@/api/axios'

const router = useRouter()
const route = useRoute()

const dialog = ref(true)
const loading = ref(false)
const error = ref(null)
const success = ref(false)
const token = ref(route.query.token)
let errorTimeout = null

const handleAccept = async () => {
  if (!token.value) {
    error.value = 'Invalid invitation link. Token is missing.'
    return
  }

  loading.value = true
  error.value = null

  try {
    const formData = new FormData()
    formData.append('token', token.value)

    await apiClient.post('/accept', formData)

    success.value = true
    setTimeout(() => {
      router.push('/my-team')
    }, 2000)
  } catch (err) {
    let errorMessage = 'Failed to accept invitation. The invitation might be expired or invalid.'
    
    if (err.message) {
      errorMessage = err.message
    } else if (err.data) {
      errorMessage = err.data.message || err.data.error || JSON.stringify(err.data)
    }
    
    error.value = errorMessage
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  router.push('/home')
}

watch(error, (newError) => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
  }
  
  if (newError) {
    errorTimeout = setTimeout(() => {
      error.value = null
    }, 5000)
  }
})

onMounted(() => {
  if (!token.value) {
    error.value = 'Invalid invitation link. Token is missing.'
  }
})
</script>

<style scoped>
.accept-invitation-page {
  background-color: #f5f5f5;
  min-height: 100vh;
}
</style>

