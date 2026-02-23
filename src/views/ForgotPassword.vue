<template>
  <v-container fluid class="fill-height">
    <v-row align="center" justify="center" class="fill-height">
      <v-col cols="12" sm="10" md="8" lg="5" xl="4">
        <!-- <div class="text-center mb-6">
          <v-avatar color="primary" size="48" class="mb-2">
            <v-icon icon="mdi-folder-multiple" color="white" size="32" />
          </v-avatar>
          <h1 class="text-h5 font-weight-bold">ProjectFlow</h1>
        </div> -->

        <BaseCard>
          <v-card-title class="font text-center mb-2 pa-0">
            Forgot Password
          </v-card-title>
          <v-card-subtitle class="text-center mb-8 pa-0">
            Enter your email address to reset your password.
          </v-card-subtitle>

          <v-alert
            v-if="error"
            type="error"
            variant="tonal"
            class="mb-4"
            closable
            @click:close="clearError"
          >
            {{ error }}
          </v-alert>

          <v-alert
            v-if="success"
            type="success"
            variant="tonal"
            class="mb-4"
          >
            Password reset email sent! Please check your inbox.
          </v-alert>

          <v-form ref="form" @submit.prevent="handleForgotPassword">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              class="mb-6"
              :rules="[rules.required, rules.email]"
              :disabled="loading"
              required
            />

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              class="mb-4"
              :loading="loading"
              :disabled="loading || success"
            >
              Send Password Reset Email
            </v-btn>

            <v-btn
              variant="text"
              color="primary"
              size="large"
              block
              :to="{ name: 'Login' }"
            >
              Back to Login
            </v-btn>
          </v-form>
        </BaseCard>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useStore } from 'vuex'
import BaseCard from '@/components/BaseCard.vue'

const store = useStore()

const email = ref('')
const form = ref(null)
const success = ref(false)
let errorTimeout = null

const loading = computed(() => store.getters['auth/loading'])
const error = computed(() => store.getters['auth/error'])

const rules = {
  required: (value) => !!value || 'This field is required',
  email: (value) => {
    const pattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(value) || 'Invalid email address'
  }
}

const clearError = () => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
    errorTimeout = null
  }
  store.dispatch('auth/clearError')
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

const handleForgotPassword = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  success.value = false
  const result = await store.dispatch('auth/forgotPassword', {
    email: email.value
  })

  if (result.success) {
    success.value = true
    email.value = ''
  }
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
.font
{
  font-size: x-large;
  font-weight: bold;
}
</style>

